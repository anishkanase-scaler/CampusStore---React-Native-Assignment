import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CampusStoreHome() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={styles.appName}>CampusStore 🎀</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationBox}>
            <Text style={styles.locationText}>📍 Main Campus</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Search for notebooks, pens, snacks..."
          placeholderTextColor="#C084A8"
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Shop by Category 🌸</Text>
        <Text style={styles.sectionText}>
          Everything you need for hostel and classes in one place. Browse stationery, hostel
          snacks, bottles, study gear and room essentials picked for campus life.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F7',
  },
  header: {
    backgroundColor: '#F9A8D4',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#831843',
  },
  tagline: {
    fontSize: 14,
    color: '#9D174D',
    marginTop: 4,
  },
  locationBox: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginLeft: 10,
  },
  locationText: {
    fontSize: 13,
    color: '#BE185D',
    fontWeight: '600',
  },
  searchBox: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FBCFE8',
    borderRadius: 24,
    paddingHorizontal: 18,
    height: 48,
    fontSize: 15,
    color: '#831843',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9D174D',
  },
  sectionText: {
    fontSize: 14,
    color: '#7C3A5A',
    marginTop: 6,
    lineHeight: 21,
  },
});
