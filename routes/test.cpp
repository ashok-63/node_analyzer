#include <QCoreApplication>
#include <QWebSocket>
#include <QTimer>
#include <QDebug>

class WebSocketClient : public QObject {
    Q_OBJECT
public:
    WebSocketClient(const QUrl &url, QObject *parent = nullptr) : QObject(parent) {
        connect(&m_webSocket, &QWebSocket::connected, this, &WebSocketClient::onConnected);
        connect(&m_webSocket, &QWebSocket::disconnected, this, &WebSocketClient::onDisconnected);
        connect(&m_webSocket, QOverload<QAbstractSocket::SocketError>::of(&QWebSocket::error),
                this, &WebSocketClient::onError);

        qDebug() << "Connecting to:" << url;
        m_webSocket.open(url);
    }

private slots:
    void onConnected() {
        qDebug() << "WebSocket connected!";
        connect(&m_webSocket, &QWebSocket::textMessageReceived,
                this, &WebSocketClient::onTextMessageReceived);

        // Send a test message after connecting
        m_webSocket.sendTextMessage(QStringLiteral("Hello from Qt client"));
    }

    void onTextMessageReceived(const QString &message) {
        qDebug() << "Message received from server:" << message;
    }

    void onDisconnected() {
        qDebug() << "WebSocket disconnected!";
        QCoreApplication::quit();
    }

    void onError(QAbstractSocket::SocketError error) {
        qDebug() << "WebSocket error:" << error << m_webSocket.errorString();
    }

private:
    QWebSocket m_webSocket;
};

int main(int argc, char *argv[]) {
    QCoreApplication a(argc, argv);
    QUrl url(QStringLiteral("ws://localhost:3000"));
    WebSocketClient client(url);
    return a.exec();
}

#include "main.moc"
