import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const API_KEY = '550076ec03bf0fcd6cc81fe3'; 

const currencies = [
  { label: 'United States Dollar', value: 'USD', flag: '🇺🇸' },
  { label: 'Euro', value: 'EUR', flag: '🇪🇺' },
  { label: 'Pakistani Rupee', value: 'PKR', flag: '🇵🇰' },
  { label: 'Indian Rupee', value: 'INR', flag: '🇮🇳' },
  { label: 'Japanese Yen', value: 'JPY', flag: '🇯🇵' },
  { label: 'Australian Dollar', value: 'AUD', flag: '🇦🇺' },
  { label: 'British Pound', value: 'GBP', flag: '🇬🇧' },
  { label: 'Canadian Dollar', value: 'CAD', flag: '🇨🇦' },
  { label: 'Swiss Franc', value: 'CHF', flag: '🇨🇭' },
  { label: 'Chinese Yuan', value: 'CNY', flag: '🇨🇳' },
];

export default function App() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState(null);

  const convertCurrency = async () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Invalid Input', 'Enter a valid number greater than 0');
      return;
    }

    setLoading(true);
    setConvertedAmount(null);

    try {
      const res = await fetch(
        `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`
      );
      const data = await res.json();

      if (data.result !== 'success') {
        Alert.alert('API failed', );
      }
      const conversionRate = data.conversion_rates[toCurrency];

      if (!conversionRate) {
        throw new Error('Invalid currency');
      }
      setRate(conversionRate.toFixed(4));
      setConvertedAmount((numAmount * conversionRate).toFixed(4));
    } catch (error) {
      Alert.alert('Error', error.message || 'Something went wrong');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setConvertedAmount(null);
    setRate(null);
  };

  return (
    <LinearGradient colors={['#4facfe', '#00f2fe']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Live Currency Converter</Text>
        <View style={styles.inputCard}>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            value={amount}
            onChangeText={(text) => {
              setAmount(text);
              setConvertedAmount(null); 
              setRate(null);
            }}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>From</Text>
          <Text style={styles.labelText}>To</Text>
        </View>
        <View style={styles.row}>
          <Dropdown
            style={styles.dropdown}
            data={currencies}
            labelField="label"
            valueField="value"
            value={fromCurrency} 
             autoScroll={false}
            onChange={item => setFromCurrency(item.value)}
          />

          <TouchableOpacity style={styles.swapButton} onPress={swapCurrencies}>
            <Text style={{ fontSize: 22 }}>⇄</Text>
          </TouchableOpacity>

          <Dropdown
            style={styles.dropdown}
            data={currencies}
            labelField="label"
            valueField="value"
            value={toCurrency} 
             autoScroll={false}
            onChange={item => setToCurrency(item.value)}
          />
        </View>
        <TouchableOpacity style={styles.convertButton} onPress={convertCurrency}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.convertText}>Convert</Text>}
        </TouchableOpacity>
        {convertedAmount && !loading && (
          <View style={styles.resultCard}>
            <Text style={styles.resultText}>
              {parseFloat(amount).toFixed(3)} {fromCurrency} = {convertedAmount} {toCurrency}
            </Text>
            <Text style={styles.rateText}>
              1 {fromCurrency} = {rate} {toCurrency}
            </Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },

  container: {
    flexGrow: 1,
    paddingVertical: hp('5'),
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: hp('4'),
  },

  inputCard: {
    width: wp('85%'),
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: hp('3'),
    elevation: 4,
  },

  input: {
    fontSize: 18,
    paddingHorizontal: 10,
  },

  labelRow: {
    width: wp('85%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  labelText: {
    color: '#fff',
    fontWeight: 'bold', 
    fontSize: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('85%'),
    alignItems: 'center',
  },

  dropdown: {
    width: wp('33%'),
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: hp('6'),
  },

  swapButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
  },

  convertButton: {
    backgroundColor: '#007aff',
    width: wp('84%'),
    height: hp('7'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
marginTop: hp('5'),
  },

  convertText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  resultCard: {
    width: wp('85%'),
    backgroundColor: '#fff',
    padding: hp('2'),
    borderRadius: 12,
    alignItems: 'center', 
    marginTop: hp('5'),
  },

  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  rateText: {
    marginTop:hp('1'),
    color: '#555',
  },
});