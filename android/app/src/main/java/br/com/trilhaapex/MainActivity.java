package br.com.trilhaapex;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.LinearLayout;

import androidx.webkit.WebViewAssetLoader;

import java.util.Locale;

/**
 * Versão Android do Trilha Apex.
 *
 * As lições (HTML e JavaScript em src/main/resources/web) vão dentro do APK e são
 * abertas numa WebView, sem precisar de internet. A leitura em voz alta usa o
 * TextToSpeech do próprio Android, exposto à página como window.AndroidTTS.
 */
public class MainActivity extends Activity {

    private static final String HOST = "appassets.androidplatform.net";
    private static final String INICIO = "https://" + HOST + "/assets/index.html";
    private static final int AZUL = 0xFF0B6BCB;
    private static final int ESCURO = 0xFF0C1322;

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsPronto;
    private String loginPendente;
    private boolean paginaPronta;

    @Override
    @SuppressWarnings("deprecation")
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);

        // Desenha de ponta a ponta e reserva manualmente o espaço das barras do sistema.
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);

        LinearLayout raiz = new LinearLayout(this);
        raiz.setOrientation(LinearLayout.VERTICAL);
        raiz.setBackgroundColor(ESCURO);

        View barraTopo = new View(this);
        barraTopo.setBackgroundColor(AZUL);
        View barraBase = new View(this);
        barraBase.setBackgroundColor(ESCURO);
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);

        raiz.addView(barraTopo, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0));
        raiz.addView(web, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        raiz.addView(barraBase, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0));

        raiz.setOnApplyWindowInsetsListener((v, insets) -> {
            int topo, base, esq, dir;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                topo = i.top;
                base = i.bottom;
                esq = i.left;
                dir = i.right;
            } else {
                topo = insets.getSystemWindowInsetTop();
                base = insets.getSystemWindowInsetBottom();
                esq = insets.getSystemWindowInsetLeft();
                dir = insets.getSystemWindowInsetRight();
            }
            barraTopo.getLayoutParams().height = topo;
            barraBase.getLayoutParams().height = base;
            v.setPadding(esq, 0, dir, 0);
            barraTopo.requestLayout();
            barraBase.requestLayout();
            return insets;
        });

        WebSettings ajustes = web.getSettings();
        ajustes.setJavaScriptEnabled(true);
        ajustes.setDomStorageEnabled(true);
        ajustes.setAllowFileAccess(false);
        ajustes.setAllowContentAccess(false);
        ajustes.setMediaPlaybackRequiresUserGesture(false);

        WebViewAssetLoader carregador = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return carregador.shouldInterceptRequest(req.getUrl());
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                paginaPronta = true;
                entregarLogin();
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri uri = req.getUrl();
                if (HOST.equals(uri.getHost())) {
                    return false;
                }
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignorado) {
                    // nenhum app para abrir o link
                }
                return true;
            }
        });

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS && tts != null) {
                int r = tts.setLanguage(Locale.forLanguageTag("pt-BR"));
                ttsPronto = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
                if (!ttsPronto) {
                    ttsPronto = tts.setLanguage(Locale.getDefault()) >= TextToSpeech.LANG_AVAILABLE;
                }
            }
        });
        web.addJavascriptInterface(new Voz(), "AndroidTTS");
        web.addJavascriptInterface(new App(), "AndroidApp");
        Lembrete.agendar(this);

        setContentView(raiz);
        receberLogin(getIntent());
        if (estado != null) {
            web.restoreState(estado);
        } else {
            web.loadUrl(INICIO);
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        receberLogin(intent);
    }

    /** Recebe o retorno do login social: trilhaapex://login#login=DADOS */
    private void receberLogin(Intent intent) {
        if (intent == null || intent.getData() == null) return;
        Uri uri = intent.getData();
        if (!"trilhaapex".equals(uri.getScheme()) || !"login".equals(uri.getHost())) return;
        String frag = uri.getEncodedFragment();
        if (frag == null || !frag.startsWith("login=")) return;
        // Só caracteres de base64url passam para o JavaScript.
        loginPendente = frag.substring(6).replaceAll("[^A-Za-z0-9_\\-]", "");
        intent.setData(null);
        entregarLogin();
    }

    private void entregarLogin() {
        if (loginPendente == null || !paginaPronta || web == null) return;
        String dados = loginPendente;
        loginPendente = null;
        web.evaluateJavascript("window.__loginRetorno && window.__loginRetorno('" + dados + "')", null);
    }

    /** Ponte de voz chamada pelo JavaScript da página. */
    final class Voz {
        @JavascriptInterface
        public void speak(String texto, double velocidade) {
            if (tts == null || texto == null) return;
            tts.setSpeechRate((float) velocidade);
            tts.speak(texto, TextToSpeech.QUEUE_FLUSH, null, "trilha");
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public boolean ready() {
            return ttsPronto;
        }
    }

    /** Ponte com recursos do Android: lembrete diário, status da sequência e compartilhar. */
    final class App {
        @JavascriptInterface
        public void setReminder(boolean ativo, int hora, int minuto) {
            Lembrete.prefs(MainActivity.this).edit()
                    .putBoolean("ativo", ativo)
                    .putInt("hora", Math.max(0, Math.min(23, hora)))
                    .putInt("minuto", Math.max(0, Math.min(59, minuto)))
                    .apply();
            Lembrete.agendar(MainActivity.this);
            if (ativo && Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7));
            }
        }

        @JavascriptInterface
        public void setStatus(int sequencia, String ultimoDia) {
            Lembrete.prefs(MainActivity.this).edit()
                    .putInt("sequencia", sequencia)
                    .putString("ultimoDia", ultimoDia == null ? "" : ultimoDia)
                    .apply();
        }

        @JavascriptInterface
        public void setNome(String nome) {
            Lembrete.prefs(MainActivity.this).edit().putString("nome", nome == null ? "" : nome).apply();
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url == null || !url.startsWith("https://")) return;
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                } catch (Exception ignorado) {
                    // nenhum navegador instalado
                }
            });
        }

        @JavascriptInterface
        public void share(String texto) {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_SUBJECT, "Backup do Trilha Apex");
                i.putExtra(Intent.EXTRA_TEXT, texto);
                try {
                    startActivity(Intent.createChooser(i, "Guardar backup em"));
                } catch (Exception ignorado) {
                    // nenhum app para compartilhar
                }
            });
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        // Deixa a página tratar o "voltar" (fechar lição, janela ou aba); se não tratar, sai do app.
        web.evaluateJavascript("window.__voltar ? window.__voltar() : false", valor -> {
            if (!"true".equals(valor)) {
                finish();
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle estado) {
        super.onSaveInstanceState(estado);
        web.saveState(estado);
    }

    @Override
    protected void onPause() {
        if (tts != null) tts.stop();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.shutdown();
            tts = null;
        }
        if (web != null) {
            web.destroy();
        }
        super.onDestroy();
    }
}
