importScripts(
    "https://www.gstatic.com/firebasejs/12.18.0/firebase-app-compat.js"
);

importScripts(
    "https://www.gstatic.com/firebasejs/12.18.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
    apiKey: "AIzaSyCOfb1imPNZyclsv4BQx6Nrl31PY4ALaYI",
    authDomain: "sistema-jhonatan-2026.firebaseapp.com",
    projectId: "sistema-jhonatan-2026",
    storageBucket: "sistema-jhonatan-2026.firebasestorage.app",
    messagingSenderId: "173429499943",
    appId: "1:173429499943:web:de646a2f574a145e590602"
});

const mensagensFirebase = firebase.messaging();

mensagensFirebase.onBackgroundMessage((mensagem) => {
    const dados = mensagem.data || {};

    const titulo =
        dados.titulo ||
        "📅 Sistema Jhonatan 2026";

    const opcoes = {
        body:
            dados.mensagem ||
            "Você tem um compromisso agendado.",

        tag:
            dados.compromissoId ||
            "agenda-sistema-jhonatan",

        data: {
            url:
                "https://maldivas411.github.io/sistema-jhonatan-2026/"
        }
    };

    return self.registration.showNotification(
        titulo,
        opcoes
    );
});

self.addEventListener(
    "notificationclick",
    (evento) => {
        evento.notification.close();

        evento.waitUntil(
            clients.openWindow(
                "https://maldivas411.github.io/sistema-jhonatan-2026/"
            )
        );
    }
);