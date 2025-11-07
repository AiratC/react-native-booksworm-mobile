import React, { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useRouter } from "expo-router";
import styles from './../../assets/styles/create.styles';
import { Ionicons } from "@expo/vector-icons";
import COLORS from '../../constants/colors';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { useAuthStore } from '../../store/authStore'
import { API_URL } from '../../constants/api.js';

const Create = () => {
   const [title, setTitle] = useState('');
   const [caption, setCaption] = useState('');
   const [rating, setRating] = useState(3);
   const [image, setImage] = useState(null);
   const [imageBase64, setImageBase64] = useState(null);
   const [loading, setLoading] = useState(false);

   const router = useRouter();
   const { token } = useAuthStore();

   const pickImage = async () => {
      try {
         if(Platform.OS !== 'web') {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if(status !== 'granted') {
               Alert.alert('Доступ запрещен', 'Для загрузки изображения нам нужны права доступа к фотопленке.');
               return;
            }
         }

         const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: "images",
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
            base64: true,
         });

         if(!result.canceled) {
            setImage(result.assets[0].uri);


            if(result.assets[0].base64) {
               setImageBase64(result.assets[0].base64);
            } else {
               const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri, {
                  encoding: FileSystem.EncodingType.Base64,
               });
               setImageBase64(base64)
            }
         };

      } catch (error) {
         console.log(error);
         Alert.alert("Ошибка", 'Проблема загрузки изображения');
      }
   };

   const handleSubmit = async () => {
      if(!title || !caption || !imageBase64 || !rating) {
         Alert.alert('Ошибка', 'Пожалуйста заполните все поля');
         return;
      };

      try {
         setLoading(true);

         const uriParts = image.split('.');
         const fileType = uriParts[uriParts.length - 1];
         const imageType = fileType ? `image/${fileType.toLowerCase()}` : 'image/jpeg';

         const imageDataUrl = `data:${imageType};base64,${imageBase64}`;

         const response = await fetch(`${API_URL}/api/books`, {
            method: "POST",
            headers: {
               "Authorization": `Bearer ${token}`,
               "Content-Type": "application/json",
            },
            body: JSON.stringify({
               title,
               caption,
               rating: rating.toString(),
               image: imageDataUrl
            })
         })
         console.log('response', response)

         const data = await response.json();
         console.log(`data`, data)
         if(!response.ok) throw new Error(data.message || `Что-то пошло не так`);

         Alert.alert("Успех!", "Книга успешно добавлена");
         setTitle('');
         setCaption('');
         setRating('');
         setImage(null);
         setImageBase64(null);
         router.push('/');

      } catch (error) {
         console.log(`catch error`, error);
         Alert.alert("Ошибка", error.message || "Что-то пошло не так")
      } finally {
         setLoading(false);
      }

   };

   const renderRatingPicker = () => {
      const stars = [];
      for(let i = 1; i <= 5; i++) {
         stars.push(
            <TouchableOpacity key={i} onPress={() => setRating(i)} style={styles.starButton}>
               <Ionicons
                  name={i <= rating ? "star" : "star-outline"}
                  size={32}
                  color={i <= rating ? "#f4b400" : COLORS.textSecondary}
               />
            </TouchableOpacity>
         )
      };

      return <View style={styles.ratingContainer}>{stars}</View>
   }

   return (
      <KeyboardAvoidingView
         style={{ flex: 1 }}
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
         <ScrollView contentContainerStyle={styles.container} style={styles.scrollViewStyle}>

            <View style={styles.card}>
               {/* HEADER */}
               <View style={styles.header}>
                  <Text style={styles.title}>Добавить рекомендацию книги</Text>
                  <Text style={styles.subtitle}>Поделитесь любимыми книгами с другими</Text>
               </View>

               <View style={styles.form}>
                  {/* BOOK TITLE */}
                  <View style={styles.formGroup}>
                     <Text style={styles.label}>Заголовок книги</Text>
                     <View style={styles.inputContainer}>
                        <Ionicons
                           name='book-outline'
                           size={20}
                           color={COLORS.textSecondary}
                           style={styles.inputIcon}
                        />
                        <TextInput
                           style={styles.input}
                           placeholder='Введите заголовок'
                           placeholderTextColor={COLORS.placeholderText}
                           value={title}
                           onChangeText={setTitle}
                        />
                     </View>
                  </View>

                  {/* RATING */}
                  <View style={styles.formGroup}>
                     <Text style={styles.label}>Ваш рейтинг</Text>
                     { renderRatingPicker() }
                  </View>

                  {/* IMAGE */}
                  <View style={styles.formGroup}>
                     <Text style={styles.label}>Изображение</Text>
                     <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                        {
                           image ? (
                              <Image source={{ uri: image }} style={styles.previewImage}/>
                           ) : (
                              <View style={styles.placeholderContainer}>
                                 <Ionicons
                                    name='image-outline'
                                    size={40}
                                    color={COLORS.textSecondary}
                                 />
                                 <Text style={styles.placeholderText}>Выбрать изображение</Text>
                              </View>
                           )
                        }
                     </TouchableOpacity>
                  </View>

                  {/* CAPTION */}
                  <View style={styles.formGroup}>
                     <Text style={styles.label}>Подпись</Text>
                     <TextInput
                        style={styles.textArea}
                        placeholder='Напишите свой отзыв или мысли об этой книге...'
                        placeholderTextColor={COLORS.placeholderText}
                        value={caption}
                        onChangeText={setCaption}
                        multiline
                     />
                  </View>

                  <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
                     {
                        loading ? (
                           <ActivityIndicator color={COLORS.white} />
                        ) : (
                           <>
                              <Ionicons
                                 name='cloud-upload-outline'
                                 size={20}
                                 color={COLORS.white}
                                 style={styles.buttonIcon} 
                              />
                              <Text style={styles.buttonText}>Отправить</Text>
                           </>
                        )
                     }
                  </TouchableOpacity>
               </View>
            </View>
         </ScrollView>
      </KeyboardAvoidingView>
   )
}

export default Create