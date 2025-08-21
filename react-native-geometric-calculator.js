// App.js - Calculadora de Área Geométrica React Native
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';

const App = () => {
  // Estados para controlar a forma selecionada e os valores
  const [selectedShape, setSelectedShape] = useState('rectangle');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [side, setSide] = useState('');
  const [base, setBase] = useState('');
  const [height, setHeight] = useState('');
  const [radius, setRadius] = useState('');
  const [result, setResult] = useState('');

  // Funções para calcular a área de cada forma
  const calculateRectangleArea = () => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    if (isNaN(l) || isNaN(w) || l <= 0 || w <= 0) {
      return 'Insira valores válidos maiores que zero';
    }
    return (l * w).toFixed(2);
  };

  const calculateSquareArea = () => {
    const s = parseFloat(side);
    if (isNaN(s) || s <= 0) {
      return 'Insira um valor válido maior que zero';
    }
    return (s * s).toFixed(2);
  };

  const calculateTriangleArea = () => {
    const b = parseFloat(base);
    const h = parseFloat(height);
    if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
      return 'Insira valores válidos maiores que zero';
    }
    return ((b * h) / 2).toFixed(2);
  };

  const calculateCircleArea = () => {
    const r = parseFloat(radius);
    if (isNaN(r) || r <= 0) {
      return 'Insira um valor válido maior que zero';
    }
    return (Math.PI * r * r).toFixed(2);
  };

  // Função principal para calcular baseado na forma selecionada
  const calculateArea = () => {
    let area;
    switch (selectedShape) {
      case 'rectangle':
        area = calculateRectangleArea();
        break;
      case 'square':
        area = calculateSquareArea();
        break;
      case 'triangle':
        area = calculateTriangleArea();
        break;
      case 'circle':
        area = calculateCircleArea();
        break;
      default:
        area = 'Selecione uma forma';
    }
    setResult(area);
    
    // Mostrar alert com resultado (opcional)
    if (!isNaN(parseFloat(area))) {
      Alert.alert(
        'Área Calculada! 🎉',
        `A área é: ${area} cm²`,
        [{ text: 'OK', style: 'default' }]
      );
    }
  };

  // Função para limpar todos os campos
  const clearAll = () => {
    setLength('');
    setWidth('');
    setSide('');
    setBase('');
    setHeight('');
    setRadius('');
    setResult('');
  };

  // Renderizar campos de input baseado na forma selecionada
  const renderInputs = () => {
    switch (selectedShape) {
      case 'rectangle':
        return (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Comprimento (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={length}
              onChangeText={setLength}
              placeholder="Digite o comprimento"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
            <Text style={styles.inputLabel}>Largura (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={width}
              onChangeText={setWidth}
              placeholder="Digite a largura"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        );
      case 'square':
        return (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Lado (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={side}
              onChangeText={setSide}
              placeholder="Digite o lado do quadrado"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        );
      case 'triangle':
        return (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Base (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={base}
              onChangeText={setBase}
              placeholder="Digite a base do triângulo"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
            <Text style={styles.inputLabel}>Altura (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={height}
              onChangeText={setHeight}
              placeholder="Digite a altura do triângulo"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        );
      case 'circle':
        return (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Raio (cm)</Text>
            <TextInput
              style={styles.textInput}
              value={radius}
              onChangeText={setRadius}
              placeholder="Digite o raio do círculo"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        );
      default:
        return null;
    }
  };

  const getShapeColor = (shape) => {
    switch (shape) {
      case 'rectangle': return '#3498db';
      case 'square': return '#2ecc71';
      case 'triangle': return '#9b59b6';
      case 'circle': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getShapeIcon = (shape) => {
    switch (shape) {
      case 'rectangle': return '⬛';
      case 'square': return '🟦';
      case 'triangle': return '🔺';
      case 'circle': return '🔴';
      default: return '';
    }
  };

  const shapes = [
    { key: 'rectangle', name: 'Retângulo', icon: '⬛' },
    { key: 'square', name: 'Quadrado', icon: '🟦' },
    { key: 'triangle', name: 'Triângulo', icon: '🔺' },
    { key: 'circle', name: 'Círculo', icon: '🔴' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={getShapeColor(selectedShape)} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: getShapeColor(selectedShape) }]}>
          <Text style={styles.headerTitle}>
            {getShapeIcon(selectedShape)} Calculadora Geométrica
          </Text>
          <Text style={styles.headerSubtitle}>Calcule áreas facilmente</Text>
        </View>

        <View style={styles.content}>
          {/* Seleção de Formas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selecione a forma geométrica:</Text>
            <View style={styles.shapesGrid}>
              {shapes.map((shape) => (
                <TouchableOpacity
                  key={shape.key}
                  style={[
                    styles.shapeButton,
                    selectedShape === shape.key && [
                      styles.shapeButtonSelected,
                      { borderColor: getShapeColor(shape.key) }
                    ]
                  ]}
                  onPress={() => {
                    setSelectedShape(shape.key);
                    clearAll();
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.shapeIcon}>{shape.icon}</Text>
                  <Text style={[
                    styles.shapeName,
                    selectedShape === shape.key && { color: getShapeColor(shape.key) }
                  ]}>
                    {shape.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Campos de Input */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Insira as medidas:</Text>
            {renderInputs()}
          </View>

          {/* Botões de Ação */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[styles.calculateButton, { backgroundColor: getShapeColor(selectedShape) }]}
              onPress={calculateArea}
              activeOpacity={0.8}
            >
              <Text style={styles.calculateButtonText}>Calcular Área</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearAll}
              activeOpacity={0.7}
            >
              <Text style={styles.clearButtonText}>Limpar</Text>
            </TouchableOpacity>
          </View>

          {/* Resultado */}
          {result !== '' && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>🎯 Resultado:</Text>
              {isNaN(parseFloat(result)) ? (
                <Text style={styles.resultError}>{result}</Text>
              ) : (
                <View>
                  <Text style={styles.resultValue}>{result} cm²</Text>
                  <Text style={styles.resultSubtitle}>Área da forma selecionada</Text>
                </View>
              )}
            </View>
          )}

          {/* Informações sobre as fórmulas */}
          <View style={styles.formulasContainer}>
            <Text style={styles.formulasTitle}>💡 Fórmulas utilizadas:</Text>
            <Text style={styles.formulaText}>• <Text style={styles.bold}>Retângulo:</Text> comprimento × largura</Text>
            <Text style={styles.formulaText}>• <Text style={styles.bold}>Quadrado:</Text> lado²</Text>
            <Text style={styles.formulaText}>• <Text style={styles.bold}>Triângulo:</Text> (base × altura) ÷ 2</Text>
            <Text style={styles.formulaText}>• <Text style={styles.bold}>Círculo:</Text> π × raio²</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    marginTop: 5,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  shapesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  shapeButton: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shapeButtonSelected: {
    borderWidth: 3,
    backgroundColor: '#f8f9ff',
  },
  shapeIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  shapeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
    marginTop: 10,
  },
  textInput: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#495057',
  },
  buttonsContainer: {
    marginBottom: 25,
  },
  calculateButton: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  calculateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    backgroundColor: '#fff3cd',
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
    borderRadius: 10,
    padding: 20,
    marginBottom: 25,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 10,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e67e22',
  },
  resultSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 5,
  },
  resultError: {
    fontSize: 16,
    color: '#dc3545',
    fontWeight: '600',
  },
  formulasContainer: {
    backgroundColor: '#d1ecf1',
    borderWidth: 1,
    borderColor: '#bee5eb',
    borderRadius: 10,
    padding: 20,
  },
  formulasTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0c5460',
    marginBottom: 10,
  },
  formulaText: {
    fontSize: 14,
    color: '#0c5460',
    marginBottom: 5,
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
});

export default App;