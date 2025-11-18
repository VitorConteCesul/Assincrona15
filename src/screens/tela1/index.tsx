import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Container,
  Title,
  Input,
  Button,
  ButtonText
} from './styles';

import { RootStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const Login: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState<string>('');

  const handleLogin = async () => {
    if (!name.trim()) return;

    await AsyncStorage.setItem('userName', name);
    navigation.navigate('Dashboard');
  };

  return (
    <Container>
      <Title>Bem-vindo!</Title>

      <Input
        placeholder="Digite seu nome"
        value={name}
        onChangeText={setName}
        placeholderTextColor="#888"
      />

      <Button onPress={handleLogin}>
        <ButtonText>Entrar</ButtonText>
      </Button>
    </Container>
  );
};

export default Login;
