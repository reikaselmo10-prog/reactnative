import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform, Alert, Vibration, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }: { navigation: any }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRememberMeEnabled, setIsRememberMeEnabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false); 

  const handleLogin = () => {
    if (loading) return;

    // Check if fields are empty
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Please fill in both fields');
      Vibration.vibrate();
      return;
    }

    // Validate Gmail format
    const gmailRegex = /^[\w.%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid Gmail address');
      Vibration.vibrate();
      return;
    }

    // Password length validation
    if (password.length < 6) {
      Alert.alert('Invalid Password', 'Password must be at least 6 characters long');
      Vibration.vibrate();
      return;
    }

    // Simulate login
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Login successful!');
      router.push('/dashboard');
    }, 1000);
  };

  const handleGoogleLogin = () => {
    Alert.alert('Info', 'Continue with Google pressed');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#c6c2c2ff' }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
          <View
            style={{
              backgroundColor: '#cec7c7ff',
              width: '90%',
              maxWidth: 400,
              alignSelf: 'center',
              borderRadius: 20,
              padding: 25,
              shadowColor: '#5b5959ff',
              shadowOpacity: 0.4,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            {/* 🎵 Header */}
            <View style={{ alignItems: 'center', marginBottom: 30 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <Image
                  source={require('../assets/images/spotifylogo.png')}
                  style={{ width: 40, height: 40, marginRight: 10, tintColor: '#056729ff' }}
                />
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#0c0c0cff' }}>Spotify</Text>
              </View>
              <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#030303ff' }}>Log in to continue.</Text>
            </View>

            {/* 🧾 Inputs */}
            <View>
              <TextInput
                style={{
                  backgroundColor: '#ccc7c7ff',
                  borderRadius: 10,
                  padding: 12,
                  marginBottom: 15,
                  borderColor: '#05421bff',
                  borderWidth: 1,
                }}
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              {/* Password field with emoji eye icon inside */}
              <View style={{ position: 'relative' }}>
                <TextInput
                  style={{
                    backgroundColor: '#cbc4c4ff',
                    borderRadius: 10,
                    padding: 12,
                    paddingRight: 40, // Space for the eye icon
                    borderColor: '#05421bff',
                    borderWidth: 1,
                  }}
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword} 
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(prev => !prev)}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: [{ translateY: '-50%' }], 
                    padding: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                >
                  {/* Simple eye icon using emojis */}
                  <Text style={{ fontSize: 20 }}>
                    {showPassword ? '🙈' : '👁️'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Remember Me Section */}
            <View style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#0a0a0aff', fontWeight: 'bold' }}>Remember Me</Text>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                  <Switch
                    value={isRememberMeEnabled}
                    onValueChange={setIsRememberMeEnabled}
                    trackColor={{ false: '#767577', true: '#080808ff' }}
                    thumbColor={isRememberMeEnabled ? '#0b0b0bff' : '#f4f3f4'}
                  />
                </View>
              </View>
            </View>

            {/* 🔘 Login Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                backgroundColor: loading ? '#1ED760' : '#1DB954',
                borderRadius: 10,
                paddingVertical: 12,
                marginBottom: 10,
                opacity: loading ? 0.8 : 1,
              }}
              onPress={handleLogin}
            >
              <Text style={{ textAlign: 'center', color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                {loading ? 'Logging in...' : 'Log In'}
              </Text>
            </TouchableOpacity>

            {/* 📍 OR Section */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: '#ccc', marginHorizontal: 10 }} />
              <Text style={{ fontWeight: 'bold', color: '#555' }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#ccc', marginHorizontal: 10 }} />
            </View>

            {/* 📍 Google Login Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                backgroundColor: '#DB4437',
                borderRadius: 10,
                paddingVertical: 12,
              }}
              onPress={handleGoogleLogin}
            >
              <Text style={{ textAlign: 'center', color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            {/* 🔗 Links */}
            <View style={{ marginTop: 15, alignItems: 'center' }}>
              <TouchableOpacity>
                <Text style={{ color: '#0a0a0aff', fontWeight: 'bold', marginBottom: 20 }}>
                  Don't have an account?
                  <Text style={{ color: '#1f6f09ff', fontWeight: 'bold', marginLeft: 5 }}>SIGN UP</Text>
                </Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={{ color: '#0c0c0cff', marginBottom: 20 }}>RESET PASSWORD</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
