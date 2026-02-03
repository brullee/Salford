import { View, Text, Button } from "react-native";

export default function Signup({navigation}){
    return(
        <View style={{flex:1, backgroundColor:"white", justifyContent: 'center',
    alignItems: 'center',}}>
            <Text>Signup</Text>
            <Button 
            title="Login"
            onPress={() => navigation.replace('Login')}
            />
        </View>
    )
}