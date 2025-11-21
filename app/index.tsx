import { Alert, Button, FlatList, Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

const PIZZA_ICON_URL = 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png'; 
const CARINHO_ICON_URL = 'https://cdn-icons-png.flaticon.com/512/263/263142.png'; 

interface MenuItem {
  id: string;
  nome: string;
  descricao: string;
  valor: string;
  imagem: ImageSourcePropType;
}

const CARDAPIO: MenuItem[] = [
  // --- PIZZAS SALGADAS ---
  { 
    id: '1', 
    nome: 'Marguerita', 
    descricao: 'Molho de tomate, mussarela de búfala e manjericão.', 
    valor: 'R$ 45,00', 
    imagem: require('../assets/images/marguerita.png'),
  },
  { 
    id: '2', 
    nome: 'Calabresa', 
    descricao: 'Mussarela, calabresa fatiada e cebola roxa.', 
    valor: 'R$ 48,00', 
    imagem: require('../assets/images/calabresa.jpg'), 
  },
  { 
    id: '3', 
    nome: 'Quatro Queijos', 
    descricao: 'Mussarela, provolone, parmesão e gorgonzola.', 
    valor: 'R$ 52,00', 
    imagem: require('../assets/images/4q.jpg'), 
  },
  { 
    id: '4', 
    nome: 'Frango com Catupiry', 
    descricao: 'Frango desfiado e Catupiry cremoso.', 
    valor: 'R$ 50,00', 
    imagem: require('../assets/images/frango.jpg'), 
  },
  { 
    id: '5', 
    nome: 'Portuguesa', 
    descricao: 'Presunto, mussarela, ovos, cebola, ervilha, palmito e azeitonas.', 
    valor: 'R$ 55,00', 
    imagem: require('../assets/images/portuguesa.jpg'), 
  },
  { 
    id: '6', 
    nome: 'Brócolis com Bacon', 
    descricao: 'Brócolis fresco, alho frito, bacon e mussarela.', 
    valor: 'R$ 49,00', 
    imagem: require('../assets/images/brocolis.png'), 
  },
  { 
    id: '7', 
    nome: 'Alho e Óleo', 
    descricao: 'Mussarela, alho dourado no azeite e orégano.', 
    valor: 'R$ 43,00', 
    imagem: require('../assets/images/alho.jpg'), 
  },
  { 
    id: '8', 
    nome: 'Queijo e Presunto', 
    descricao: 'Presunto cozido, mussarela, tomate e orégano.', 
    valor: 'R$ 46,00',
    imagem: require('../assets/images/presunto.png'),
  },
  { 
    id: '9', 
    nome: 'Strogonoff', 
    descricao: 'Mussarela, strogonoff de carne e batata palha.', 
    valor: 'R$ 47,00', 
    imagem: require('../assets/images/strog.png'), 
  },
  { 
    id: '10', 
    nome: 'Hot Dog', 
    descricao: 'Salsicha, mussarela, tomate, milho, ervilha e batata palha.', 
    valor: 'R$ 40,00', 
    imagem: require('../assets/images/hot.jpg'), 
  },
  
  // --- PIZZAS DOCES ---
  { 
    id: '11', 
    nome: 'Beijinho', 
    descricao: 'Chocolate branco, coco ralado e leite condensado.', 
    valor: 'R$ 50,00', 
    imagem: require('../assets/images/beijo.jpg'),
  },
  { 
    id: '12', 
    nome: 'Brigadeiro', 
    descricao: 'Chocolate ao leite e granulado de chocolate.', 
    valor: 'R$ 52,00', 
    imagem: require('../assets/images/briga.jpg'),
  },
  { 
    id: '13', 
    nome: 'Banana com Canela', 
    descricao: 'Banana fatiada, leite condensado e canela em pó.', 
    valor: 'R$ 54,00', 
    imagem: require('../assets/images/banana.jpg'),
  },
  { 
    id: '14', 
    nome: 'Chocolate com Morango', 
    descricao: 'Chocolate ao leite derretido e morangos frescos.', 
    valor: 'R$ 56,00', 
    imagem: require('../assets/images/morango.jpg'),
  },

  // --- BEBIDAS ---
  { 
    id: '15', 
    nome: 'Guaraná Antarctica 2L', 
    descricao: 'Garrafa de 2 Litros.', 
    valor: 'R$ 12,00', 
    imagem: require('../assets/images/guarana.png'), 
  },
  { 
    id: '16', 
    nome: 'Coca-Cola 2L', 
    descricao: 'Garrafa de 2 Litros.', 
    valor: 'R$ 14,00', 
    imagem: require('../assets/images/cocacola.png'), 
  },
  { id: '17', nome: 'Fanta Laranja 2L', 
    descricao: 'Refrigerante de Laranja.', 
    valor: 'R$ 12,00',
    imagem: require('../assets/images/fanta.png'), 
  },
  { id: '18', 
    nome: 'Suco de Laranja', 
    descricao: 'Jarra de 1 litro, natural.', 
    valor: 'R$ 22,00',
    imagem: require('../assets/images/orange.png'),
  }
  
];


const renderItem = ({ item }: { item: MenuItem }) => (
  <View style={styles.itemContainer}>
    
    {/* Imagem do Produto */}
    <Image 
      style={styles.itemImage} 
      source={item.imagem} 
      resizeMode="cover" 
    />

    {/* Conteúdo de Texto e Botão */}
    <View style={styles.itemContent}>
      
      <Text style={styles.nomeText}>{item.nome}</Text>
      <Text style={styles.descricaoText}>{item.descricao}</Text>
      <Text style={styles.valorText}>{item.valor}</Text>
      
      <View style={styles.buttonWrapper}>
        <Button 
          title="ADICIONAR" 
          color={Cores.Vermelho} 
          onPress={() => Alert.alert(`Adicionado!`, `${item.nome} foi adicionado ao seu carrinho.`)}
        />
      </View>
    </View>
  </View>
);



export default function App() {
  return (
    <View style={styles.container}>
      
      {/* CABEÇALHO */}
      <View style={styles.header}>
          <Image
              source={{ uri: PIZZA_ICON_URL }} 
              style={styles.iconLeft}
              resizeMode="contain"
          />
          <Text style={styles.headerText}>Bonna Massa</Text>
          
          <Image
              source={{ uri: CARINHO_ICON_URL }}
              style={styles.iconRight}
          />
      </View>
      
      {/* Subtítulo */}
      <View style={styles.subheaderContainer}>
         <Text style={styles.subheaderText}>Cardápio Italiano • 18 Itens</Text>
      </View>

      {/* LISTA DE PRODUTOS */}
      <FlatList
        data={CARDAPIO}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}


const Cores = {
  Verde: '#008C45',   
  Branco: '#FFFFFF', 
  Vermelho: '#D92121', 
  Fundo: '#F5F5F5',   
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.Fundo,
    paddingTop: 40,
  },
  
  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Cores.Branco,
    borderBottomWidth: 4,
    borderBottomColor: Cores.Verde, 
    elevation: 5,
  },
  headerText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Cores.Vermelho,
    textAlign: 'center',
    flex: 1,
  },
  iconLeft: {
    width: 35,
    height: 35,
  },
  iconRight: {
    width: 30,
    height: 30,
    tintColor: Cores.Vermelho,
  },
  
  subheaderContainer: {
    backgroundColor: '#EAEAEA',
    paddingVertical: 8,
  },
  subheaderText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 1,
  },

  listContent: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  
  itemContainer: {
    flexDirection: 'row', 
    backgroundColor: Cores.Branco,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },

  itemImage: {
    width: 110,
    height: '100%',
    resizeMode: 'cover',
  },

  itemContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  
  nomeText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: Cores.Verde, 
    marginBottom: 4,
  },
  descricaoText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  valorText: {
    fontSize: 18,
    fontWeight: '900',
    color: Cores.Vermelho, 
  },
  
  buttonWrapper: {
    marginTop: 10,
    alignSelf: 'flex-end', 
    borderRadius: 6,
    overflow: 'hidden',
    width: 100,
  },
  
  separator: {
    height: 5,
  },
});