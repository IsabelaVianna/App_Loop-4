import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
 
function App() {
 
  let menuElementos = null;
  let leitorElementos = null;
  let tabElementos = null;
  let i = 0;
 
  const AUTOR = "Isabela Vianna";
  const DATA  = "23/03/2026";
 
  let ArrayMenuItens  = ['Leituras Ativas', 'Livros Concluídos', 'Lista de espera', 'Favoritos', 'Estatísticas'];
  let ArrayMenuIcones = [
    'https://cdn-icons-png.flaticon.com/512/2702/2702154.png',
    'https://cdn-icons-png.flaticon.com/512/190/190411.png',
    'https://cdn-icons-png.flaticon.com/512/1380/1380641.png',
    'https://cdn-icons-png.flaticon.com/512/1077/1077035.png',
    'https://cdn-icons-png.flaticon.com/512/2920/2920277.png',
  ];
 
  let ArrayNomes  = ['Ana Xavier','Carlos Agusto','Beatriz Melo','Rafael Costa','Júlia Ramos'];
  let ArrayCargos = ['Leitora apaixonada', 'Crítico Literário', 'Escritor de Livros', 'Leitor Casual', 'Booktoker'];
  let ArrayFotos  = [
    'https://randomuser.me/api/portraits/women/44.jpg',
    'https://randomuser.me/api/portraits/men/32.jpg',
    'https://randomuser.me/api/portraits/women/68.jpg',
    'https://randomuser.me/api/portraits/men/75.jpg',
    'https://randomuser.me/api/portraits/women/90.jpg',
  ];
 
  let ArrayTabIcones = [
    'https://cdn-icons-png.flaticon.com/512/1946/1946488.png',
    'https://cdn-icons-png.flaticon.com/512/622/622669.png',
    'https://cdn-icons-png.flaticon.com/512/2702/2702154.png',
    'https://cdn-icons-png.flaticon.com/512/1077/1077063.png',
    'https://cdn-icons-png.flaticon.com/512/512/512142.png',
  ];
  let ArrayTabLabels = ['Início', 'Buscar', 'Estante', 'Perfil', 'Mais'];
 
  while (i < ArrayMenuItens.length) {
    menuElementos = (
      <>
        {menuElementos}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff8f0', padding: 14, borderBottomWidth: 1, borderBottomColor: '#f0e4d4' }}>
          <Image
            source={{ uri: ArrayMenuIcones[i] }}
            style={{ width: 28, height: 28, marginRight: 14 }}
          />
          <Text style={{ flex: 1, fontSize: 15, color: '#5a3e2b' }}>{ArrayMenuItens[i]}</Text>
          <Text style={{ fontSize: 22, color: '#c8a97e' }}>›</Text>
        </View>
      </>
    );
    i++;
  }
  i = 0;
  while (i < ArrayNomes.length) {
    leitorElementos = (
      <>
        {leitorElementos}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff8f0', padding: 14, borderBottomWidth: 1, borderBottomColor: '#f0e4d4' }}>
          <Image
            source={{ uri: ArrayFotos[i] }}
            style={{ width: 44, height: 44, borderRadius: 22, marginRight: 14 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#5a3e2b' }}>{ArrayNomes[i]}</Text>
            <Text style={{ fontSize: 12, color: '#a07850' }}>{ArrayCargos[i]}</Text>
          </View>
          <Text style={{ fontSize: 22, color: '#c8a97e' }}>›</Text>
        </View>
      </>
    );
    i++;
  }
  i = 0;
  while (i < ArrayTabIcones.length) {
    tabElementos = (
      <>
        {tabElementos}
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Image
            source={{ uri: ArrayTabIcones[i] }}
            style={{ width: 24, height: 24 }}
          />
          <Text style={{ fontSize: 10, color: '#a07850', marginTop: 2 }}>{ArrayTabLabels[i]}</Text>
        </View>
      </>
    );
    i++;
  }
 
  return (
    <View style={{ backgroundColor: '#fdf6ee', flex: 1 }}>
 
      <View id='cabecalho' style={{
        borderBottomRightRadius: 25, borderTopLeftRadius: 25,
        backgroundColor: '#c8a97e', flex: 2,
        justifyContent: 'center', alignItems: 'center'
      }}>
        <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>ESTANTE VIRTUAL</Text>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2702/2702154.png' }}
          style={{ width: 80, height: 80, borderRadius: 15 }}
        />
        <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Sua estante mais organizada 📚</Text>
      </View>
 
      <ScrollView id='corpo' style={{ backgroundColor: 'white', flex: 5 }}>
        <View style={{ marginTop: 14, marginHorizontal: 16, borderRadius: 14, overflow: 'hidden' }}>
          {menuElementos}
        </View>
        <View style={{ marginTop: 14, marginHorizontal: 16, borderRadius: 14, overflow: 'hidden' }}>
          {leitorElementos}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>

      <View id='rodape' style={{ backgroundColor: '#c8a97e', flex: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
        {tabElementos}
      </View>
 
    </View>
  );
}
 
export default App;
 