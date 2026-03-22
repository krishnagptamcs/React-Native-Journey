import { StyleSheet, Text, View } from "react-native";

type KrishnaGreetProps = {
  name: string;
};

export default function KrishnaGreet({ name }: KrishnaGreetProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome {name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "red" },
  text: { color: "green", fontSize: 18 },
});
