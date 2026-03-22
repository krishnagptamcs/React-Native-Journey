import KrishnaGreet from "@/components/KrishnaGreet";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  StatusBar,
  View,
} from "react-native";

export default function Index() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: "plum" }}>
      {/* <View
        style={{ backgroundColor: "lightblue", width: 200, height: 200 }}
      ></View>
      <View
        style={{ backgroundColor: "green", width: 200, height: 200 }}
      ></View> */}
      {/* <Text>
        <Text style={{ color: "white" }}>Hello</Text> Krishna ji wahtsup ?
      </Text>
      <Image source={logoImg} style={{ width: 300, height: 300 }} />
      <Image
        source={{ uri: "https://picsum.photos/200" }}
        style={{ width: 300, height: 300 }}
      />

      <ImageBackground source={logoImg}>
        <Text>I am visible</Text>
      </ImageBackground> */}
      {/* Tow handle the top bar like batter , network , time , and others in terms of ui only */}
      <StatusBar backgroundColor={"lightgreen"} barStyle={"dark-content"} />
      {/* To show loader , just as toast library in reatc */}
      <ActivityIndicator size={"large"} color={"red"} />

      {/* Alert dialog , just showing some pop up when it cause an error */}
      <Button
        title="Alert"
        onPress={() =>
          Alert.alert("Invalid!", "Idiot you are", [
            {
              text: "Cancel",
              onPress: () => console.log("Cancel clicked"),
            },
            {
              text: "Krishna",
              onPress: () => console.log("Krishna clicked"),
            },
            {
              text: "Krishna 2",
              onPress: () => console.log("Krishna clicked"),
            },
            {
              text: "Krishna 3",
              onPress: () => console.log("Krishna clicked"),
            },
          ])
        }
      />

      <Button
        title="Press Here"
        // onPress={() => console.log("Hey you clicked")}
        onPress={() => setModalOpen(true)}
        color={"midnightblue"}
      />

      <KrishnaGreet name="Krishna" />
      <KrishnaGreet name="Krishna2" />

      {/* <Modal
        visible={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        animationType="slide"
        presentationStyle="formSheet"
      >
        <View
          style={{ flex: 1, backgroundColor: "red", width: 100, height: 50 }}
        >
          <Text>Hello , You just open modal</Text>
          <Button title="Close modal" onPress={() => setModalOpen(false)} />
        </View>
      </Modal> */}
    </View>
  );
}
