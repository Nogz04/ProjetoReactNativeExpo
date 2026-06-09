import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import CustomToggle from './components/CustomToggle';
import RadioGroup from './components/RadioGroup';

export default function App() {
  // 1. Estados para capturar os dados do formulário
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [sexo, setSexo] = useState(''); // 'Masculino' ou 'Feminino'
  const [aceitarTermos, setAceitarTermos] = useState(false);
  const [receberEmail, setReceberEmail] = useState(false);

  // Estado para armazenar a lista de contatos salva
  const [contatos, setContatos] = useState([]);

  // 3. Lógica de Validação e Salvamento
  const handleSalvar = () => {
    // Validação do checkbox "Aceitar Termos" - Se for false, bloqueia o salvamento
    if (!aceitarTermos) {
      Alert.alert('Atenção', 'É obrigatório aceitar os termos.');
      return;
    }

    // Validação dos campos obrigatórios em branco
    if (!nome.trim() || !cpf.trim() || !telefone.trim()) {
      Alert.alert('Atenção', 'Os campos Nome, CPF e Telefone são obrigatórios.');
      return;
    }

    // Criação do novo objeto de contato com um ID único gerado a partir do timestamp atual
    const novoContato = {
      id: Date.now().toString(),
      nome,
      cpf,
      telefone,
      endereco,
      sexo,
      aceitarTermos,
      receberEmail,
    };

    // Adiciona o novo contato à lista (imutabilidade com spread operator)
    setContatos([...contatos, novoContato]);

    // Limpa todos os campos do formulário para nova entrada
    setNome('');
    setCpf('');
    setTelefone('');
    setEndereco('');
    setSexo('');
    setAceitarTermos(false);
    setReceberEmail(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Cadastro de Contatos</Text>

      {/* Formulário - Inputs de Texto */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="CPF"
          value={cpf}
          onChangeText={setCpf}
          keyboardType="numeric" // Facilita exibindo apenas teclado numérico
        />
        <TextInput
          style={styles.input}
          placeholder="Telefone"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Endereço"
          value={endereco}
          onChangeText={setEndereco}
        />

        {/* Componente Reutilizável de Radio Buttons */}
        <RadioGroup 
          options={[
            { label: 'Masculino', value: 'Masculino' },
            { label: 'Feminino', value: 'Feminino' }
          ]}
          selectedValue={sexo}
          onSelect={setSexo}
        />

        {/* Componentes Reutilizáveis de Checkboxes */}
        <CustomToggle 
          label="Aceitar Termos (obrigatório)" 
          value={aceitarTermos} 
          onToggle={() => setAceitarTermos(!aceitarTermos)} 
        />
        <CustomToggle 
          label="Receber informações por e-mail" 
          value={receberEmail} 
          onToggle={() => setReceberEmail(!receberEmail)} 
        />

        {/* Botão de Salvar destacado em azul */}
        <TouchableOpacity style={styles.button} onPress={handleSalvar} activeOpacity={0.8}>
          <Text style={styles.buttonText}>SALVAR</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Exibição dos Dados com FlatList */}
      <FlatList
        style={styles.list}
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            {/* Formato visual solicitado nos requisitos */}
            <Text style={styles.cardTitle}>{index + 1} - {item.nome}</Text>
            <Text style={styles.cardText}>CPF: {item.cpf}</Text>
            <Text style={styles.cardText}>Telefone: {item.telefone}</Text>
            <Text style={styles.cardText}>Endereço: {item.endereco}</Text>
            <Text style={styles.cardText}>Sexo: {item.sexo}</Text>
            <Text style={styles.cardText}>{item.aceitarTermos ? 'Aceitou termos' : 'Não aceitou termos'}</Text>
            <Text style={styles.cardText}>{item.receberEmail ? 'Quer receber e-mail' : 'Não quer receber e-mail'}</Text>
          </View>
        )}
      />
    </View>
  );
}

// 5. Estilização e Boas Práticas
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60, // Dá espaço em relação ao topo/status bar
  },
  headerTitle: {
    fontSize: 18,
    marginLeft: 20,
    marginBottom: 15,
    color: '#333'
  },
  formContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e8e8e8', // Bordas leves
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#2196F3', // Botão azul destacado
    padding: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  card: {
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  cardText: {
    fontSize: 13,
    color: '#333',
    marginBottom: 1,
  }
});
