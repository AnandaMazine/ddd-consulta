import { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar
} from "react-native";

import { buscarDDD } from "./src/services/api";
import { DDDResponse } from "./src/types/DDDResponses";

export default function App() {

  // Estado do input
  const [ddd, setDDD] = useState("");

  // Estado do retorno da API
  const [dados, setDados] = useState<DDDResponse | null>(null);

  // Estado de loading
  const [loading, setLoading] = useState(false);

  // Estado para controlar busca
  const [buscar, setBuscar] = useState(false);

  // Estado de erro
  const [erro, setErro] = useState("");

  useEffect(() => {

    async function consultarDDD() {

      if (!buscar) return;

      try {

        setLoading(true);
        setErro("");

        const resposta = await buscarDDD(ddd);

        setDados(resposta);

      } catch (error) {

        setDados(null);
        setErro("DDD não encontrado");

      } finally {

        setLoading(false);
        setBuscar(false);
      }
    }

    consultarDDD();

  }, [buscar]);

  function handleBuscar() {

    // Validação
    if (ddd.length !== 2) {
      setErro("Digite um DDD válido com 2 números");
      return;
    }

    setBuscar(true);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.titulo}>Consulta de DDD</Text>
            <Text style={styles.subtituloHeader}>
              Digite o código de área para descobrir o estado e as cidades
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>DDD</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite o DDD"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              maxLength={2}
              value={ddd}
              onChangeText={setDDD}
            />

            <TouchableOpacity
              style={styles.botao}
              onPress={handleBuscar}
              activeOpacity={0.85}
            >
              <Text style={styles.textoBotao}>Buscar</Text>
            </TouchableOpacity>

            {loading && (
              <ActivityIndicator size="large" color="#2563EB" style={styles.loading} />
            )}

            {erro !== "" && (
              <View style={styles.erroBox}>
                <Text style={styles.erro}>{erro}</Text>
              </View>
            )}
          </View>

          {dados && (
            <View style={styles.resultadoCard}>
              <View style={styles.resultadoTopo}>
                <Text style={styles.resultadoTitle}>Resultado</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{dados.state}</Text>
                </View>
              </View>

              <Text style={styles.citiesTitle}>Cidades:</Text>

              <FlatList
                data={dados.cities}
                keyExtractor={(item) => item}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View style={styles.cityRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.cidade}>{item}</Text>
                  </View>
                )}
              />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#CBD5E1"
  },

  flex: {
    flex: 1
  },

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#CBD5E1"
  },

  header: {
    marginTop: 10,
    marginBottom: 18
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center"
  },

  subtituloHeader: {
    marginTop: 8,
    color: "#334155",
    textAlign: "center",
    lineHeight: 20
  },

  card: {
    backgroundColor: "#CBD5E1",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    shadowColor: "#424343ff",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4
  },

  label: {
    color: "#334155",
    marginBottom: 8,
    fontWeight: "600"
  },

  input: {
    backgroundColor: "#CBD5E1",
    color: "#0F172A",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 14,
    fontSize: 16
  },

  botao: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 6,
    shadowColor: "#2563EB",
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16
  },

  loading: {
    marginTop: 10
  },

  erroBox: {
    marginTop: 14,
    backgroundColor: "#3B0A0A",
    borderColor: "#F87171",
    borderWidth: 1,
    padding: 12,
    borderRadius: 12
  },

  erro: {
    color: "#FCA5A5",
    textAlign: "center"
  },

  resultadoCard: {
    marginTop: 18,
    backgroundColor: "#CBD5E1",
    shadowColor: "#424343ff",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#CBD5E1"
  },

  resultadoTopo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },

  resultadoTitle: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "700"
  },

  badge: {
    backgroundColor: "#1D4ED8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700"
  },

  citiesTitle: {
    color: "#0F172A",
    fontSize: 16,
    marginBottom: 10
  },

  cityRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#a5a6a6ff"
  },

  bullet: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#0F172A",
    marginRight: 10,
    marginTop: 6
  },

  cidade: {
    flex: 1,
    color: "#0F172A",
    fontSize: 15,
    lineHeight: 21
  }

});