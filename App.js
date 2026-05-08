import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Keyboard,
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [serie, setSerie] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarSerie() {
    if (nome.length < 3) {
      Alert.alert('Busca inválida', 'Digite ao menos 3 letras.');
      return;
    }

    setSerie(null);
    setLoading(true);
    Keyboard.dismiss();

    try {
      
      const resposta = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${nome}`);
      const dados = await resposta.json();

      if (!dados) {
        Alert.alert('Não encontrado', 'Nenhuma série encontrada com esse nome.');
        return;
      }

      setSerie(dados); 
    } catch (erro) {
      Alert.alert('Erro', 'A rede do SENAI pode estar bloqueando o acesso ou a API está fora do ar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>DANPRO SHOW</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Malcolm ou Greys Anatomy"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="words"
      />

      <TouchableOpacity style={styles.botao} onPress={buscarSerie}>
        <Text style={styles.botaoTexto}>Buscar Dados</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#3455e9" style={{ marginTop: 24 }} />}

      {serie && (
        <View style={styles.resultado}>
          <Text style={styles.item}><Text style={styles.label}>Nome:</Text> {serie.name}</Text>
          <Text style={styles.item}><Text style={styles.label}>Idioma:</Text> {serie.language}</Text>
          <Text style={styles.item}><Text style={styles.label}>Gênero:</Text> {serie.genres?.join(', ')}</Text>
          <Text style={styles.item}><Text style={styles.label}>Status:</Text> {serie.status}</Text>
          <Text style={styles.item}><Text style={styles.label}>Nota:</Text> {serie.rating?.average || 'N/A'}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    paddingTop: 250,
    backgroundColor: '#5e1212',
  },
  titulo: {
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#ffffff',
  },
  input: {
    borderWidth: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    borderColor: '#583535',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#000000',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 32,
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderColor: '#000000',
    gap: 8,
  },
  label: {
    fontWeight: 'bold',
  },
  item: {
    fontSize: 16,
    color: '#444',
  },
});