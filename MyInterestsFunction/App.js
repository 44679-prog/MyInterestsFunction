import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView, Image } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);

  const changenumber = () => {
    if (number < 5) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

  return (
//
    <View>
 
  <Pressable onPress={() => changenumber()}>
       
        <Text
     
          style={
              // Argument -- Inside of a Style Tag
            number === 1
              ? styles.paragraph
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my first interest. this is {number}
        </Text>
      </Pressable>

 {number == 1 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph2}>
        This is Blitzwing.
      </Text>
    </View>
     <View style={styles.container2}>
            <Image
        source={require('./Blitzwing-removebg-preview.png')}
        style={styles.image}
      />
    </View>
         <View style={styles.container3}>
      <Text style={styles.paragraph3}>
       He's not my favorite transformer or anything I just think his G1 colors are cool. On the topic, the entire transformers franchise has been my biggest interest in the last 7 months.
      </Text>
    </View>
    </ScrollView> : number == 2 ? <ScrollView>
 <View style={styles.container4}>
      <Text style={styles.paragraph4}>
        This is Art.
      </Text>
    </View>
     <View style={styles.container5}>
            <Image
        source={require('./Art.jpg')}
        style={styles.image}
      />
    </View>
         <View style={styles.container6}>
      <Text style={styles.paragraph5}>
       Art is something I've only recently started becoming passionate in thanks to my brother and now making art is one of my best hobbies and a soon to be lifestyle.
      </Text>
    </View>
    </ScrollView> : number == 3 ? <ScrollView>
 <View style={styles.container7}>
      <Text style={styles.paragraph6}>
        This is Farming 
      </Text>
    </View>
     <View style={styles.container8}>
            <Image
        source={require('./Farming.jpg')}
        style={styles.image}
      />
    </View>
         <View style={styles.container9}>
      <Text style={styles.paragraph7}>
       Farming vegetables is a job I've considered so I can stay physically active.
      </Text>
    </View>
    </ScrollView> : number == 4 ? <ScrollView>
 <View style={styles.container10}>
      <Text style={styles.paragraph8}>
        This is Caravan Palace.
      </Text>
    </View>
     <View style={styles.container11}>
            <Image
        source={require('./Caravan Palace.jpg')}
        style={styles.image}
      />
    </View>
         <View style={styles.container12}>
      <Text style={styles.paragraph9}>
       This is one of my favorite musical artists this entire year.
      </Text>
    </View>
    </ScrollView> : number == 5 ? <ScrollView>
 <View style={styles.container13}>
      <Text style={styles.paragraph10}>
        This is Amphibia
      </Text>
    </View>
     <View style={styles.container14}>
            <Image
        source={require('./Amphibia.jpg')}
        style={styles.image}
      />
    </View>
         <View style={styles.container15}>
      <Text style={styles.paragraph11}>
       This is one of my favorite shows in the last 5 years that I haven't finished.
      </Text>
    </View>
    </ScrollView> : null }
    </View>
  );
};

// Output (like HTML) ends here

//need to export the Component.
export default App;

//Styling -- Like CSS starts here.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#eee37fff',
    padding: 10,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#9763c2ff',
    padding: 60,
    alignItems: 'center'
  },
  container3: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#eee37fff',
    padding: 20,
  },
container4: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000ff',
    padding: 10,
  },
  container5: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'black',
    padding: 60,
    alignItems: 'center'
  },
  container6: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000ff',
    padding: 20,
  },
  container7: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffffff',
    padding: 10,
  },
  container8: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffffff',
    padding: 60,
    alignItems: 'center'
  },
  container9: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffffff',
    padding: 20,
  },
  container10: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#233158ff',
    padding: 10,
  },
  container11: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#233158ff',
    padding: 60,
    alignItems: 'center'
  },
  container12: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#233158ff',
    padding: 20,
  },
  container13: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#0f313bff',
    padding: 10,
  },
  container14: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#53c988ff',
    padding: 60,
    alignItems: 'center'
  },
  container15: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#0f313bff',
    padding: 20,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
   paragraph2: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#74386aff'
  },
   paragraph3: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#74386aff'
  },
  paragraph4: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#3850d8ff'
  },
  paragraph5: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#3850d8ff'
  },
  paragraph6: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#c54169ff'
  },
  paragraph7: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#c54169ff'
  },
  paragraph8: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e1e2ebff'
  },
  paragraph9: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e1e2ebff'
  },
  paragraph10: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fa6666ff'
  },
  paragraph11: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fa6666ff'
  },
  paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },

  paragraph50: {
    margin: 14,
    fontSize: 58,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
});