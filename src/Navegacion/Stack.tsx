import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Screen/HomeScreen';
import Imagenuno from '../Screen/Imagenuno';
import Imagendos from '../Screen/Imagendos';
import Mayor from '../Screen/Mayor';
import Menor from '../Screen/Menor';


export type RootStackParamlist ={
    Home: undefined;
    Imagenuno: undefined;
    Imagendos: undefined;
    Mayor: undefined;
    Menor: undefined;
};
const StackNav = createNativeStackNavigator<RootStackParamlist>();

const Stack = () => {
  return (
    
    <StackNav.Navigator screenOptions = {{ headerTitleAlign: "center"}} >
     <StackNav.Screen name = "Home" component = {HomeScreen} options = {{title: "Bienvenido"}} />
     <StackNav.Screen name = "Imagenuno" component = {Imagenuno} options = {{title: "Imagen 1"}} />
     <StackNav.Screen name = "Imagendos" component = {Imagendos} options = {{title: "Imagen 2"}} />
     <StackNav.Screen name = "Mayor" component = {Mayor} options = {{title: "Mayor o igual"}} />
     <StackNav.Screen name = "Menor" component = {Menor} options = {{title: "Menor o igual"}} />

   </StackNav.Navigator>
  )
}
export default Stack;