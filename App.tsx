import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [modalOpen, setModalOpen] = useState<boolean>(false)

  return (
    <SafeAreaView>
      <StatusBar style="auto" />
        <Pressable onPress={() => setModalOpen(true)}>
          <Text>Show modal message</Text>
        </Pressable>
        { modalOpen && <Pressable onPress={() => setModalOpen(false)}>
          <Text style={styles.placeholder}>PLACEHOLDER close</Text>
        </Pressable>
        }
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    paddingTop: 100,
  }
});
