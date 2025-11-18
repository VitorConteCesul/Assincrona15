import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  Container,
  WelcomeText,
  SubText,
} from './styles';

const Dashboard: React.FC = () => {
  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    async function loadName() {
      const storedName = await AsyncStorage.getItem('userName');
      if (storedName) setUserName(storedName);
    }
    loadName();
  }, []);

  return (
    <Container>
      <WelcomeText>Olá, {userName}</WelcomeText>
    </Container>
  );
};

export default Dashboard;
