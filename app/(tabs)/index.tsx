import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  Linking,
  StyleSheet,
  Platform,
} from "react-native";

export default function TelaInicial() {
  const [numero, setNumero] = useState("");
  const [mensagem] = useState(
    "preciso de ajuda me ajude vc e meu contato de emergencia"
  );

  const codigoPais = "55";

  function limparNumero(texto: string) {
    return texto.replace(/\D/g, "");
  }

  function montarNumeroCompleto(numeroDigitado: string) {
    const numeroLimpo = limparNumero(numeroDigitado);

    if (numeroLimpo.startsWith(codigoPais)) {
      return numeroLimpo;
    }

    return codigoPais + numeroLimpo;
  }

  async function mandarWhatsApp() {
  if (!numero.trim()) {
    Alert.alert("Erro", "Digite um número de telefone.");
    return;
  }

  if (!/^\d+$/.test(numero.trim())) {
    Alert.alert("Erro", "Insira só o número de telefone.");
    return;
  }

  const numeroCompleto = montarNumeroCompleto(numero);

  if (numeroCompleto.length <= codigoPais.length) {
    Alert.alert("Erro", "Coloque um número válido.");
    return;
  }

  const textoCodificado = encodeURIComponent(mensagem);

  const url =
    Platform.OS === "web"
      ? `https://wa.me/${numeroCompleto}?text=${textoCodificado}`
      : `whatsapp://send?phone=${numeroCompleto}&text=${textoCodificado}`;

  try {
    await Linking.openURL(url);
  } catch (erro) {
    Alert.alert("Erro", "Não foi possível abrir o WhatsApp.");
  }
}


  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Alerta +</Text>
      <Text style={estilos.subtitulo}>
        Digite o número de telefone para enviar a mensagem.
      </Text>

      <TextInput
        style={estilos.entrada}
        placeholder="Digite o número de telefone"
        placeholderTextColor="#8a8a8a"
        value={numero}
        onChangeText={setNumero}
        keyboardType="phone-pad"
      />

      <Pressable style={estilos.botao} onPress={mandarWhatsApp}>
        <Text style={estilos.textoBotao}>SOS</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0f0f10",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: "#b8b8b8",
    textAlign: "center",
    marginBottom: 24,
  },
  entrada: {
    backgroundColor: "#1b1b1d",
    borderWidth: 1,
    borderColor: "#2f2f35",
    color: "#ffffff",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 18,
    fontSize: 16,
  },
  botao: {
    backgroundColor: "#d62828",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
  textoBotao: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
