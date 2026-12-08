package br.com.trilhaapex;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import java.util.Random;

/**
 * Lembrete diário: agenda um alarme no horário escolhido e mostra uma notificação
 * convidando a estudar. Não avisa nos dias em que a pessoa já estudou.
 */
public class Lembrete extends BroadcastReceiver {

    static final String PREFS = "trilha";
    static final String CANAL = "lembrete_diario";
    private static final int ID_NOTIFICACAO = 1001;

    @Override
    public void onReceive(Context ctx, Intent intent) {
        String acao = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(acao) || "android.intent.action.MY_PACKAGE_REPLACED".equals(acao)) {
            agendar(ctx);
            return;
        }
        notificar(ctx);
    }

    static SharedPreferences prefs(Context ctx) {
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private static String dia(int deslocamento) {
        Calendar c = Calendar.getInstance();
        c.add(Calendar.DAY_OF_YEAR, deslocamento);
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(c.getTime());
    }

    /** Agenda (ou cancela) o alarme diário conforme as preferências salvas. */
    static void agendar(Context ctx) {
        SharedPreferences p = prefs(ctx);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = PendingIntent.getBroadcast(ctx, 0,
                new Intent(ctx, Lembrete.class).setAction("br.com.trilhaapex.LEMBRAR"),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        if (!p.getBoolean("ativo", false)) return;

        Calendar quando = Calendar.getInstance();
        quando.set(Calendar.HOUR_OF_DAY, p.getInt("hora", 19));
        quando.set(Calendar.MINUTE, p.getInt("minuto", 0));
        quando.set(Calendar.SECOND, 0);
        quando.set(Calendar.MILLISECOND, 0);
        if (quando.getTimeInMillis() <= System.currentTimeMillis()) {
            quando.add(Calendar.DAY_OF_YEAR, 1);
        }
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, quando.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pi);
    }

    static void criarCanal(Context ctx) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = ctx.getSystemService(NotificationManager.class);
            if (nm != null && nm.getNotificationChannel(CANAL) == null) {
                NotificationChannel canal = new NotificationChannel(CANAL, "Lembrete diário", NotificationManager.IMPORTANCE_DEFAULT);
                canal.setDescription("Aviso para estudar e manter a sequência de dias");
                nm.createNotificationChannel(canal);
            }
        }
    }

    private static void notificar(Context ctx) {
        SharedPreferences p = prefs(ctx);
        if (!p.getBoolean("ativo", false)) return;
        String ultimo = p.getString("ultimoDia", "");
        if (dia(0).equals(ultimo)) return; // já estudou hoje

        int sequencia = p.getInt("sequencia", 0);
        String nome = p.getString("nome", "");
        String titulo;
        String texto;
        if (sequencia > 0 && dia(-1).equals(ultimo)) {
            titulo = (nome.isEmpty() ? "Sua" : nome + ", sua") + " sequência de " + sequencia + (sequencia > 1 ? " dias" : " dia") + " está em jogo!";
            texto = "Faça uma lição rapidinha para não perder. A Nuvi está esperando você.";
        } else {
            String[] frases = {
                    "Cinco minutos de estudo hoje já fazem diferença.",
                    "Que tal uma lição rápida? Sua carreira Salesforce agradece.",
                    "Todo dev sênior já foi iniciante. Bora para a próxima lição?",
                    "Missões do dia e baú de XP esperando por você!"
            };
            titulo = nome.isEmpty() ? "Hora de estudar!" : "Hora de estudar, " + nome + "!";
            texto = frases[new Random().nextInt(frases.length)];
        }

        criarCanal(ctx);
        PendingIntent abrir = PendingIntent.getActivity(ctx, 0,
                new Intent(ctx, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(ctx, CANAL)
                : new Notification.Builder(ctx);
        b.setSmallIcon(R.drawable.ic_notif)
                .setContentTitle(titulo)
                .setContentText(texto)
                .setStyle(new Notification.BigTextStyle().bigText(texto))
                .setColor(0xFF0B6BCB)
                .setContentIntent(abrir)
                .setAutoCancel(true)
                .setWhen(new Date().getTime());

        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try {
                nm.notify(ID_NOTIFICACAO, b.build());
            } catch (SecurityException semPermissao) {
                // o usuário não permitiu notificações
            }
        }
    }
}
