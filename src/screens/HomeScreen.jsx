import {StyleSheet, Text, View} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AppNavigation = () => {
  return (
    <SafeAreaView style ={styles.container}>
<View>
        <Text style={styles.hello}>
           Hello World ! 
        </Text>
    </View>
    </SafeAreaView>
    
  );
};

export default AppNavigation;

const styles = StyleSheet.create({
    container:{
        flex :1,
        backgroundColor :'white',
        justifyContent:'center',
    alignContent:'center',
    alignItems:'center'

    },
    hello:{
    color:'red',
    
    }

})