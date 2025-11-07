import React, { useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native'
import styles from '../../assets/styles/signup.styles'
import { Ionicons } from "@expo/vector-icons";
import COLORS from '../../constants/colors';
import { router } from 'expo-router';
import { useAuthStore } from '../../store/authStore';



const Signup = () => {
   const [username, setUsername] = useState('');
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [showPassword, setShowPassword] = useState(false);

   const { user, isLoading, register, token } = useAuthStore();


   const handleSignUp = async () => {
      console.log(`handleSignUp`)
      const result = await register(username, email, password);

      if(!result.success) Alert.alert("Ошибка", result.error);
   }

   console.log(user);
   console.log(token)

   return (
      <KeyboardAvoidingView
         style={{ flex: 1 }}
         behavior={Platform.OS === 'ios' ? "padding" : "height"}
      >
         <View style={styles.container}>
            <View style={styles.card}>
               {/* HEADER */}
               <View style={styles.header}>
                  <Text style={styles.title}>BookWorm 🐛</Text>
                  <Text style={styles.subtitle}>Поделитесь своими любимыми книгами</Text>
               </View>

               <View style={styles.formContainer}>
                  {/* USERNAME INPUT */}
                  <View style={styles.inputGroup}>
                     <Text style={styles.label}>Имя пользователя</Text>
                     <View style={styles.inputContainer}>
                        <Ionicons
                           name='person-outline'
                           size={20}
                           color={COLORS.primary}
                           style={styles.inputIcon}
                        />
                        <TextInput
                           style={styles.input}
                           placeholder='John Doe'
                           placeholderTextColor={COLORS.placeholderText}
                           value={username}
                           onChangeText={setUsername}
                        />
                     </View>
                  </View>

                  {/* EMAIL INPUT */}
                  <View style={styles.inputGroup}>
                     <Text style={styles.label}>Email</Text>
                     <View style={styles.inputContainer}>
                        <Ionicons
                           name='mail-outline'
                           size={20}
                           color={COLORS.primary}
                           style={styles.inputIcon}
                        />
                        <TextInput
                           style={styles.input}
                           placeholder='example@gmail.com'
                           value={email}
                           placeholderTextColor={COLORS.placeholderText}
                           onChangeText={setEmail}
                           keyboardType='email-address'
                           autoCapitalize='none'
                        />
                     </View>
                  </View>

                  {/* PASSWORD INPUT */}
                  <View style={styles.inputGroup}>
                     <Text style={styles.label}>Пароль</Text>
                     <View style={styles.inputContainer}>
                        {/* LEFT ICON */}
                        <Ionicons
                           name='lock-closed-outline'
                           size={20}
                           color={COLORS.primary}
                           style={styles.inputIcon}
                        />
                        {/* INPUT */}
                        <TextInput
                           style={styles.input}
                           placeholder='Введите пароль'
                           placeholderTextColor={COLORS.placeholderText}
                           value={password}
                           onChangeText={setPassword}
                           secureTextEntry={!showPassword}
                        />

                        <TouchableOpacity
                           onPress={() => setShowPassword(!showPassword)}
                           style={styles.eyeIcon}
                        >
                           <Ionicons
                              name={showPassword ? "eye-outline" : "eye-off-outline"}
                              size={20}
                              color={COLORS.primary}
                           />
                        </TouchableOpacity>
                     </View>
                  </View>

                  <TouchableOpacity
                     style={styles.button}
                     onPress={handleSignUp}
                     disabled={isLoading}
                  >
                     {
                        isLoading ? (
                           <ActivityIndicator color={`#fff`} />
                        ) : (
                           <Text style={styles.buttonText}>Регистрация</Text>
                        )
                     }
                  </TouchableOpacity>

                  {/* FOOTER */}
                  <View style={styles.footer}>
                     <Text style={styles.footerText}>Уже есть аккаунт?</Text>
                     <TouchableOpacity onPress={() => router.back()}>
                        <Text style={styles.link}>Вход</Text>
                     </TouchableOpacity>
                  </View>
               </View>
            </View>
         </View>
      </KeyboardAvoidingView>
   )
}

export default Signup