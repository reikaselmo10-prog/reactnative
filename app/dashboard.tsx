import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      {/* Top Navigation */}
      <View style={styles.navbar}>
      <View style={styles.navbar}>
     <Image
     source={require('../assets/images/spotifylogo.png')}  // Local image
     style={styles.logo}
     />
    </View>
        <View style={styles.navLinks}>
          <Text style={styles.navLinkText}>Premium</Text>
          <Text style={styles.navLinkText}>Support</Text>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            One app for{'\n'}all your sounds
          </Text>
          <Text style={styles.description}>
            Want to discover new music? {'\n'}
            Find your favorite tracks, artists, and playlists {'\n'}
            all in one place.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Get Spotify Free</Text>
          </TouchableOpacity>
        </View>

        {/* Mockup image on right */}
        <Image
        source={require('../assets/images/Spotify1.jpg')} 
        style={styles.mockupImage}
        resizeMode="contain"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#d0d4c9ff',
    flex: 4,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    alignItems: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    tintColor: '#0e6a2fff',
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navLinkText: {
    color: '#042a06ff',
    fontSize: 16,
    marginHorizontal: 10,
  },
  loginButton: {
    borderColor: '#1DB954',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 6,
    marginLeft: 10,
  },
  loginButtonText: {
    color: '#1DB954',
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 40,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    paddingRight: 20,
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: '#070707ff',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#144b1fff',
    marginBottom: 30,
    lineHeight: 24,
  },
  ctaButton: {
    backgroundColor: '#1DB954',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 50,
    alignSelf: 'flex-start',
  },
  ctaButtonText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mockupImage: {
    width: 100,
    height: 200,
  },
});
