import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
} 





// import { LinearGradient } from 'expo-linear-gradient';
// import React, { useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { Dropdown } from 'react-native-element-dropdown';
// import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

// const API_KEY = '550076ec03bf0fcd6cc81fe3';

// const currencies = [
//   { label: 'United States Dollar', value: 'USD', flag: '🇺🇸' },
//   { label: 'Euro', value: 'EUR', flag: '🇪🇺' },
//   { label: 'Pakistani Rupee', value: 'PKR', flag: '🇵🇰' },
//   { label: 'Indian Rupee', value: 'INR', flag: '🇮🇳' },
//   { label: 'Japanese Yen', value: 'JPY', flag: '🇯🇵' },
//   { label: 'Australian Dollar', value: 'AUD', flag: '🇦🇺' },
//   { label: 'British Pound', value: 'GBP', flag: '🇬🇧' },
//   { label: 'Canadian Dollar', value: 'CAD', flag: '🇨🇦' },
//   { label: 'Swiss Franc', value: 'CHF', flag: '🇨🇭' },
//   { label: 'Chinese Yuan', value: 'CNY', flag: '🇨🇳' },
// ];

// export default function App() {
//   const [amount, setAmount] = useState('');
//   const [fromCurrency, setFromCurrency] = useState('USD');
//   const [toCurrency, setToCurrency] = useState('EUR');
//   const [convertedAmount, setConvertedAmount] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [rate, setRate] = useState(null);

//   const convertCurrency = async () => {
//     const numAmount = parseFloat(amount);
//     if (isNaN(numAmount) || numAmount <= 0) {
//       Alert.alert('Invalid Input', 'Enter a valid number greater than 0');
//       return;
//     }

//     setLoading(true);
//     setConvertedAmount(null);

//     try {
//       const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`);
//       const data = await response.json();

//       if (data.result !== 'success') {
//         Alert.alert('Error', 'Failed to fetch conversion rates');
//         setLoading(false);
//         return;
//       }

//       const conversionRate = data.conversion_rates[toCurrency];
//       if (!conversionRate) {
//         Alert.alert('Error', 'Invalid target currency');
//         setLoading(false);
//         return;
//       }

//       setRate(conversionRate.toFixed(4));
//       setConvertedAmount((numAmount * conversionRate).toFixed(2));
//     } catch (error) {
//       Alert.alert('Error', 'Network error, try again');
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const swapCurrencies = () => {
//     const temp = fromCurrency;
//     setFromCurrency(toCurrency);
//     setToCurrency(temp);
//     setConvertedAmount(null);
//     setRate(null);
//   };

//   return (
//     <LinearGradient colors={['#4facfe', '#00f2fe']} style={styles.gradient}>
//       <ScrollView contentContainerStyle={styles.container}>
//         <Text style={styles.title}>Live Currency Converter</Text>

//         <View style={styles.inputCard}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter amount"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//           />
//         </View> 
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('1') }}>
//           <Text style={{ marginRight: wp('7'),fontSize:16 ,color:'#fff',fontWeight:'700'}}>From Currency</Text> 
//           <Text style={{marginLeft: wp('20'),fontSize:16,color:'#fff',fontWeight:'700'}}>To Currency</Text>
//         </View>

//         <View style={styles.row}>
//           <Dropdown
//             style={styles.dropdown}
//             data={currencies}
//             labelField="label"
//             valueField="value"
//             value={fromCurrency}
//             placeholder="From"
//             search
//             onChange={item => setFromCurrency(item.value)}
//             renderItem={item => (
//               <View style={styles.item}>
//                 <Text style={styles.flag}>{item.flag}</Text>
//                 <Text style={styles.label}>{item.label}</Text>
//               </View>
//             )}
//           />

//           <TouchableOpacity style={styles.swapButton} onPress={swapCurrencies}>
//             <Text style={{ fontSize: 24 }}>⇄</Text>
//           </TouchableOpacity>

//           <Dropdown
//             style={styles.dropdown}
//             data={currencies}
//             labelField="label"
//             valueField="value"
//             value={toCurrency}
//             placeholder="To"
//             search
//             onChange={item => setToCurrency(item.value)}
//             renderItem={item => (
//               <View style={styles.item}>
//                 <Text style={styles.flag}>{item.flag}</Text>
//                 <Text style={styles.label}>{item.label}</Text>
//               </View>
//             )}
//           />
//         </View>

//         <TouchableOpacity style={styles.convertButton} onPress={convertCurrency}>
//           {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.convertText}>Convert</Text>}
//         </TouchableOpacity>

//         {convertedAmount !== null && !loading && (
//           <View style={styles.resultCard}>
//             <Text style={styles.resultText}>
//               {parseFloat(amount).toFixed(2)} {fromCurrency} = {convertedAmount} {toCurrency}
//             </Text>
//             <Text style={styles.rateText}>1 {fromCurrency} = {rate} {toCurrency}</Text>
//           </View>
//         )}
//       </ScrollView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   gradient: { flex: 1 },
//   container: {
//     flexGrow: 1,
//     paddingVertical: hp('5'),
//     alignItems: 'center',
//   },
//   title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: hp('4') },
//   inputCard: {
//     width: wp('85%'),
//     backgroundColor: '#fff',
//     borderRadius: 15,
//     padding: 10,
//     marginBottom: hp('3'),
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   input: { fontSize: 18, paddingHorizontal: 10 },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: wp('85%'),
//     alignItems: 'center',
//     marginBottom: hp('3'),
//   },
//   dropdown: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     width: wp('35%'),
//     height: hp('6.5'),
//     paddingHorizontal: 10,
//   },
//   item: { flexDirection: 'row', alignItems: 'center', padding: 5 },
//   flag: { fontSize: 20 },
//   label: { marginLeft: 8, fontSize: 16 },
//   swapButton: {
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   convertButton: {
//     backgroundColor: '#007aff',
//     paddingVertical: hp('1.8'),
//     paddingHorizontal: wp('30%'),
//     borderRadius: 15,
//     marginBottom: hp('3'),
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   convertText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//   resultCard: {
//     backgroundColor: '#fff',
//     width: wp('85%'),
//     padding: hp('2.5'),
//     borderRadius: 15,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.15,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 10,
//     elevation: 5,
//   },
//   resultText: { fontSize: 20, fontWeight: 'bold', marginBottom: hp('1') },
//   rateText: { fontSize: 16, color: '#555' },
// });
