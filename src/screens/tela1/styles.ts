import styled from "styled-components/native";


export const Container = styled.View`
  flex: 1;
  justify-content: center;
  padding: 30px;
  background-color: #f5f6fa;
`;

export const Title = styled.Text`
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
  color: #2f3640;
`;

export const Input = styled.TextInput`
  border-width: 1px;
  border-color: #dcdde1;
  background-color: #fff;
  padding: 14px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 18px;
  color: #2f3640;
`;

export const Button = styled.TouchableOpacity`
  background-color: #273c75;
  padding: 15px;
  border-radius: 10px;
  align-items: center;
  margin-top: 10px;
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;
