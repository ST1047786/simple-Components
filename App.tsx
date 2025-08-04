import {useState} from 'react';
import { Button,StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [count,setcount] = useState<number>();
  const handlepress = () => console.log("you clicked the button")
  return (
    <View style={styles.container}>
      <Text>let me tap that thang girl </Text>
      <Text>{count}</Text>
      <Button
      title="click here"
      onPress={handlepress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
