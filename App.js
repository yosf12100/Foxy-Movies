
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert
} from 'react-native';

export default function App() {
  const [plays, setPlays] = useState(0);

  const playMovie = (name) => {
    const next = plays + 1;
    setPlays(next);

    if (next % 5 === 0) {
      Alert.alert('إعلان', 'هنا سيظهر إعلان بعد كل 5 تشغيلات');
    } else {
      Alert.alert('Foxy Movies', 'تشغيل: ' + name);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.logo}>FOXY MOVIES</Text>

        <View style={styles.hero}>
          <Text style={styles.title}>أفلام مجانية ومرخصة</Text>
          <Text style={styles.subtitle}>
            شاهد الأفلام العربية والأجنبية
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => playMovie('Featured Movie')}
          >
            <Text style={styles.buttonText}>▶ ابدأ المشاهدة</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.movie}
          onPress={() => playMovie('Arabic Movies')}
        >
          <Text style={styles.movieText}>🎬 أفلام عربية</Text>
        </Pressable>

        <Pressable
          style={styles.movie}
          onPress={() => playMovie('International Movies')}
        >
          <Text style={styles.movieText}>🌍 أفلام أجنبية</Text>
        </Pressable>

        <Pressable
          style={styles.movie}
          onPress={() => playMovie('Classic Movies')}
        >
          <Text style={styles.movieText}>🎞️ أفلام كلاسيكية</Text>
        </Pressable>

        <Text style={styles.counter}>
          عدد التشغيلات: {plays}
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070707',
  },
  content: {
    padding: 20,
  },
  logo: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 25,
  },
  hero: {
    backgroundColor: '#151515',
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 16,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#D4AF37',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#000000',
    fontWeight: '900',
    textAlign: 'center',
  },
  movie: {
    backgroundColor: '#151515',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
  },
  movieText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  counter: {
    color: '#D4AF37',
    textAlign: 'center',
    marginTop: 20,
  },
});
