package br.com.trilhaapex;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import javax.swing.*;
import java.awt.*;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.BindException;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * Trilha Apex: app de estudos de Salesforce.
 *
 * O programa Java sobe um pequeno servidor web local (só acessível neste computador),
 * serve as lições que estão dentro do próprio .jar e abre o app no navegador padrão.
 * Uma janelinha mostra que o app está rodando e permite reabrir ou encerrar.
 *
 * Opções de linha de comando:
 *   --sem-janela   não mostra a janela de controle (útil em servidores)
 *   --nao-abrir    não abre o navegador automaticamente
 */
public final class TrilhaApex {

    /** Porta fixa: o navegador guarda o progresso por endereço, então ela não deve mudar. */
    static final int PORTA = 47123;
    static final String SINAL = "/__trilha-apex";

    private static final Map<String, String> TIPOS = Map.of(
            "html", "text/html; charset=utf-8",
            "js", "text/javascript; charset=utf-8",
            "css", "text/css; charset=utf-8",
            "json", "application/json; charset=utf-8",
            "png", "image/png",
            "svg", "image/svg+xml",
            "ico", "image/x-icon",
            "woff2", "font/woff2",
            "txt", "text/plain; charset=utf-8");

    private TrilhaApex() {
    }

    public static void main(String[] args) throws IOException {
        List<String> opcoes = Arrays.asList(args);
        boolean semJanela = opcoes.contains("--sem-janela") || GraphicsEnvironment.isHeadless();
        boolean abrir = !opcoes.contains("--nao-abrir");

        String enderecoPadrao = "http://127.0.0.1:" + PORTA + "/";

        // Se o app já estiver aberto, só mostra de novo no navegador.
        if (jaEstaRodando(enderecoPadrao)) {
            System.out.println("O Trilha Apex já está rodando em " + enderecoPadrao);
            if (abrir) abrirNavegador(enderecoPadrao);
            return;
        }

        HttpServer servidor = criarServidor();
        String endereco = "http://127.0.0.1:" + servidor.getAddress().getPort() + "/";
        servidor.start();
        System.out.println("Trilha Apex rodando em " + endereco);
        if (servidor.getAddress().getPort() != PORTA) {
            System.out.println("Aviso: a porta " + PORTA + " estava ocupada por outro programa. "
                    + "O progresso salvo nesta sessão fica separado do habitual.");
        }

        if (abrir) abrirNavegador(endereco);

        if (!semJanela) {
            SwingUtilities.invokeLater(() -> mostrarJanela(endereco, servidor));
        } else {
            System.out.println("Pressione Ctrl+C para encerrar.");
        }
    }

    static HttpServer criarServidor() throws IOException {
        InetAddress local = InetAddress.getLoopbackAddress();
        HttpServer servidor;
        try {
            servidor = HttpServer.create(new InetSocketAddress(local, PORTA), 0);
        } catch (BindException e) {
            servidor = HttpServer.create(new InetSocketAddress(local, 0), 0);
        }
        servidor.createContext("/", TrilhaApex::atender);
        servidor.setExecutor(Executors.newFixedThreadPool(4));
        return servidor;
    }

    /** Entrega os arquivos do app guardados em /web dentro do .jar. */
    static void atender(HttpExchange troca) throws IOException {
        try {
            String metodo = troca.getRequestMethod();
            if (!"GET".equals(metodo) && !"HEAD".equals(metodo)) {
                responder(troca, 405, "text/plain; charset=utf-8", "Método não permitido".getBytes(StandardCharsets.UTF_8));
                return;
            }
            String caminho = troca.getRequestURI().getPath();
            if (SINAL.equals(caminho)) {
                responder(troca, 200, "text/plain; charset=utf-8", "ok".getBytes(StandardCharsets.UTF_8));
                return;
            }
            if (caminho == null || caminho.isEmpty() || "/".equals(caminho)) {
                caminho = "/index.html";
            }
            if (caminho.contains("..") || caminho.contains("\\") || !caminho.startsWith("/")) {
                responder(troca, 400, "text/plain; charset=utf-8", "Caminho inválido".getBytes(StandardCharsets.UTF_8));
                return;
            }
            try (InputStream in = TrilhaApex.class.getResourceAsStream("/web" + caminho)) {
                if (in == null) {
                    responder(troca, 404, "text/plain; charset=utf-8", "Não encontrado".getBytes(StandardCharsets.UTF_8));
                    return;
                }
                byte[] corpo = in.readAllBytes();
                responder(troca, 200, tipoDe(caminho), "HEAD".equals(metodo) ? null : corpo);
            }
        } finally {
            troca.close();
        }
    }

    private static void responder(HttpExchange troca, int status, String tipo, byte[] corpo) throws IOException {
        troca.getResponseHeaders().set("Content-Type", tipo);
        troca.getResponseHeaders().set("Cache-Control", "no-cache");
        troca.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
        if (corpo == null) {
            troca.sendResponseHeaders(status, -1);
            return;
        }
        troca.sendResponseHeaders(status, corpo.length);
        try (OutputStream out = troca.getResponseBody()) {
            out.write(corpo);
        }
    }

    static String tipoDe(String caminho) {
        int ponto = caminho.lastIndexOf('.');
        String ext = ponto < 0 ? "" : caminho.substring(ponto + 1).toLowerCase(Locale.ROOT);
        return TIPOS.getOrDefault(ext, "application/octet-stream");
    }

    static boolean jaEstaRodando(String endereco) {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(endereco + SINAL.substring(1)).openConnection();
            c.setConnectTimeout(500);
            c.setReadTimeout(500);
            boolean ok = c.getResponseCode() == 200;
            c.disconnect();
            return ok;
        } catch (IOException e) {
            return false;
        }
    }

    static void abrirNavegador(String endereco) {
        try {
            if (Desktop.isDesktopSupported() && Desktop.getDesktop().isSupported(Desktop.Action.BROWSE)) {
                Desktop.getDesktop().browse(URI.create(endereco));
                return;
            }
        } catch (Exception ignorado) {
            // tenta pelo comando do sistema abaixo
        }
        String so = System.getProperty("os.name", "").toLowerCase(Locale.ROOT);
        String[] comando;
        if (so.contains("win")) {
            comando = new String[]{"rundll32", "url.dll,FileProtocolHandler", endereco};
        } else if (so.contains("mac")) {
            comando = new String[]{"open", endereco};
        } else {
            comando = new String[]{"xdg-open", endereco};
        }
        try {
            new ProcessBuilder(comando).inheritIO().start();
        } catch (IOException e) {
            System.out.println("Abra no navegador: " + endereco);
        }
    }

    private static void mostrarJanela(String endereco, HttpServer servidor) {
        try {
            UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
        } catch (Exception ignorado) {
            // usa a aparência padrão
        }
        Color azul = new Color(11, 107, 203);

        JFrame janela = new JFrame("Trilha Apex");
        janela.setDefaultCloseOperation(WindowConstants.DO_NOTHING_ON_CLOSE);
        URL icone = TrilhaApex.class.getResource("/icon.png");
        if (icone != null) {
            janela.setIconImage(new ImageIcon(icone).getImage());
        }

        JPanel topo = new JPanel(new BorderLayout());
        topo.setBackground(azul);
        topo.setBorder(BorderFactory.createEmptyBorder(18, 22, 18, 22));
        JLabel titulo = new JLabel("Trilha Apex");
        titulo.setForeground(Color.WHITE);
        titulo.setFont(titulo.getFont().deriveFont(Font.BOLD, 22f));
        topo.add(titulo, BorderLayout.WEST);

        JPanel meio = new JPanel();
        meio.setLayout(new BoxLayout(meio, BoxLayout.Y_AXIS));
        meio.setBorder(BorderFactory.createEmptyBorder(18, 22, 8, 22));
        JLabel l1 = new JLabel("O app está aberto no seu navegador.");
        l1.setFont(l1.getFont().deriveFont(15f));
        JLabel l2 = new JLabel("<html>Deixe esta janela aberta enquanto estuda. Seu progresso fica salvo no navegador.</html>");
        JLabel l3 = new JLabel(endereco);
        l3.setForeground(azul);
        for (JComponent c : new JComponent[]{l1, l2, l3}) {
            c.setAlignmentX(Component.LEFT_ALIGNMENT);
            meio.add(c);
            meio.add(Box.createVerticalStrut(8));
        }

        JButton abrir = new JButton("Abrir no navegador");
        JButton sair = new JButton("Sair");
        abrir.addActionListener(e -> abrirNavegador(endereco));
        Runnable encerrar = () -> {
            servidor.stop(0);
            janela.dispose();
            System.exit(0);
        };
        sair.addActionListener(e -> encerrar.run());
        janela.addWindowListener(new java.awt.event.WindowAdapter() {
            @Override
            public void windowClosing(java.awt.event.WindowEvent e) {
                encerrar.run();
            }
        });

        JPanel botoes = new JPanel(new FlowLayout(FlowLayout.RIGHT, 10, 14));
        botoes.add(sair);
        botoes.add(abrir);
        janela.getRootPane().setDefaultButton(abrir);

        janela.getContentPane().add(topo, BorderLayout.NORTH);
        janela.getContentPane().add(meio, BorderLayout.CENTER);
        janela.getContentPane().add(botoes, BorderLayout.SOUTH);
        janela.setSize(460, 290);
        janela.setLocationRelativeTo(null);
        janela.setVisible(true);
    }
}
