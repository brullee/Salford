import { View, Text, Button } from "react-native";

export default function Login({ navigation, onLogin }){
    return(
        <View style={{flex:1, backgroundColor:"white", justifyContent: 'center',
    alignItems: 'center',}}>
            <Text>Login</Text>
            <Button 
            title="Signup" 
            onPress={() => navigation.replace('Signup')}
            />
            <Button 
            title="Actually Login" 
            onPress={onLogin}
            />
        </View>
    )
}