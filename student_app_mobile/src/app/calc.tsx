
import React, { useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native'

const Calc = () => {
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [activeField, setActiveField] = useState('price')

  const currentValue = activeField === 'price' ? price : quantity

  const handleNumber = (num: string) => {
    const newValue = currentValue + num

    if (activeField === 'price') {
      setPrice(newValue)
    } else {
      setQuantity(newValue)
    }
  }

  const handleDelete = () => {
    const newValue = currentValue.slice(0, -1)

    if (activeField === 'price') {
      setPrice(newValue)
    } else {
      setQuantity(newValue)
    }
  }

  const handleClear = () => {
    if (activeField === 'price') {
      setPrice('')
    } else {
      setQuantity('')
    }
  }

  const total = Number(price) * Number(quantity)
  const vat = total * 0.07

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>

      <Pressable
        style={[styles.input, activeField === 'price' && styles.active]}
        onPress={() => setActiveField('price')}
      >
        <Text style={styles.label}>ราคาสินค้า</Text>
        <Text style={styles.value}>{price || '0'}</Text>
      </Pressable>

      <Pressable
        style={[styles.input, activeField === 'quantity' && styles.active]}
        onPress={() => setActiveField('quantity')}
      >
        <Text style={styles.label}>จำนวนสินค้า</Text>
        <Text style={styles.value}>{quantity || '0'}</Text>
      </Pressable>

      <View style={styles.keypad}>
        {['1','2','3','4','5','6','7','8','9','C','0','⌫'].map((num) => (
          <Pressable
            key={num}
            style={styles.key}
            onPress={() => {
              if (num === 'C') {
                handleClear()
              } else if (num === '⌫') {
                handleDelete()
              } else {
                handleNumber(num)
              }
            }}
          >
            <Text style={styles.keyText}>{num}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.result}>
        <Text>ราคารวม: {total.toFixed(2)} บาท</Text>
        <Text>VAT 7%: {vat.toFixed(2)} บาท</Text>
        <Text style={styles.final}>
          รวมทั้งหมด: {(total + vat).toFixed(2)} บาท
        </Text>
      </View>
    </View>
  )
}

export default Calc

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2563eb',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  active: {
    borderColor: '#2563eb',
    borderWidth: 2,
  },
  label: {
    color: '#64748b',
    fontSize: 14,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  key: {
    width: '31%',
    height: 60,
    backgroundColor: '#ac75df',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  keyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  result: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    gap: 8,
  },
  final: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#16a34a',
  },
})
