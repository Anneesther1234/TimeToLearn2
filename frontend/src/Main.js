import React from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';

export default function Main(){
    return(
        <View style={styles.containerFlexCol}>
            <View style={{height:70,backgroundColor:'violet', marginTop:20}}></View>
            <Text style={[styles.text1,{marginTop:20}]}>Good monring Anne-Esther</Text>
            <View style={[{marginTop : 20}]}>
                <Text style={{fontWeight : 'bold',fontSize : 20}}> 
                    You have
                    <Text style={{color : 'blue'}}> 49 tasks</Text>
                </Text>    
                <Text style={{fontWeight : 'bold',fontSize : 20, flex:1}}> This month👍</Text>            
            </View>
            <View style={{height:70,backgroundColor:'gray', marginTop:40}}></View>            
            <View style={[styles.containerFlexRow, {flex:0.5}]}>
                <View style={[styles.card, {alignItems : 'center', justifyContent : 'center',gap : 5}]}>
                    <View style={[styles.CountainerRound, {backgroundColor : "#ffe0e1", borderColor: "#ED1C24",borderWidth: 1,}]}>
                        <Text style={{fontWeight : 'bold', color : '#ED1C24'}}> Cl</Text>
                    </View>
                    <Text style={{fontWeight : 'bold',}}> Canlendar</Text>
                </View>
                <View style={[styles.card, {alignItems : 'center', justifyContent : 'center',gap : 5}]}>
                    <View style={[styles.CountainerRound, {backgroundColor : "#feffdf", borderColor: "#f7e817",borderWidth: 1,}]}>
                        <Text style={{fontWeight : 'bold', color : '#f7e817'}}> Tp</Text>
                    </View>
                    <Text style={{fontWeight : 'bold',}}> Topics</Text>
                </View>
                <View style={[styles.card, {alignItems : 'center', justifyContent : 'center',gap : 5}]}>
                    <View style={[styles.CountainerRound, {backgroundColor : "#e2ffde", borderColor: "#34ed1c",borderWidth: 1,}]}>
                        <Text style={{fontWeight : 'bold', color : '#34ed1c'}}>DN</Text>
                    </View>
                    <Text style={{fontWeight : 'bold',}}> Done/Quiz</Text>
                </View>
            </View>
            <View style={[styles.containerFlexRow, {margin:10}]}>
                <Text style={{fontWeight : 'bold',fontSize : 20}}>
                    Today Tasks
                </Text> 
                <Text style={{color : 'gray'}}> See All </Text>               
            </View>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
                <View style={[styles.cardTask, {backgroundColor : 'pink'}]}>
                    <View style = {[{flex: 1, justifyContent: 'space-beteween'}]}>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:17}}>Team Meeting 🙌</Text>
                        <Text style = {{flex : 1, color :'white', fontSize:15}}>Onpen discussion for a new product</Text>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:15}}>10:00 AM</Text>
                        <View style={[styles.containerFlexRow,{flex:1}]}>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>Progess</Text>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>48%</Text>
                        </View>
                        <View style={{height:3,backgroundColor:'white'}}></View>
                    </View>
                    
                </View>
                <View style={[styles.cardTask, {backgroundColor : '#ed1cc0'}]}>
                    <View style = {[{flex: 1, justifyContent: 'space-beteween'}]}>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:17}}>Team Meeting 🙌</Text>
                        <Text style = {{flex : 1, color :'white', fontSize:15}}>Onpen discussion for a new product</Text>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:15}}>10:00 AM</Text>
                        <View style={[styles.containerFlexRow,{flex:1}]}>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>Progess</Text>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>48%</Text>
                        </View>
                        <View style={{height:3,backgroundColor:'white'}}></View>
                    </View>
                    
                </View>
                <View style={[styles.cardTask, {backgroundColor : 'green'}]}>
                    <View style = {[{flex: 1, justifyContent: 'space-beteween'}]}>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:17}}>Team Meeting 🙌</Text>
                        <Text style = {{flex : 1, color :'white', fontSize:15}}>Onpen discussion for a new product</Text>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:15}}>10:00 AM</Text>
                        <View style={[styles.containerFlexRow,{flex:1}]}>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>Progess</Text>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>48%</Text>
                        </View>
                        <View style={{height:3,backgroundColor:'white'}}></View>
                    </View>
                    
                </View>
                
                <View style={[styles.cardTask,{backgroundColor : 'orange'}]}>
                    <View style = {[{flex: 1, justifyContent: 'space-beteween'}]}>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:17}}>Team Meeting 🙌</Text>
                        <Text style = {{flex : 1, color :'white', fontSize:15}}>Onpen discussion for a new product</Text>
                        <Text style = {{flex: 1,fontWeight:'bold', color :'white', fontSize:15}}>10:00 AM</Text>
                        <View style={[styles.containerFlexRow,{flex:1}]}>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>Progess</Text>
                            <Text style = {{fontWeight:'bold', color :'white', fontSize:15}}>48%</Text>
                        </View>
                        <View style={{height:3,backgroundColor:'white'}}></View>
                    </View>
                    
                </View>
            </ScrollView>
        </View>

    );
}

const styles = StyleSheet.create({
    containerFlexCol : {
        flex : 1,
        padding : 30,
    },
    containerFlexRow :{
        flexDirection : 'row',
        gap: 12,
        justifyContent: 'space-between',
        alignItems : 'center'
    },
    CountainerRound :{
        borderRadius: 50,
        width : 50,
        height : 50,
        text : 'center',
        alignItems: 'center',     
        justifyContent: 'center',
    },
    text1 : {
        justifyContent : 'center',
        alignItems : 'center',
        color : 'gray',
        fontWeight: 'bold',
    },
    card: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 15,
        paddingHorizontal: 5, 
    },
    scrollView: {
        flex: 1,
    },
    scrollViewContent: {
        gap: 15,
    },
    cardTask : {
        height: 220,
        width: 200, 
        borderRadius: 20,
        padding: 23,
    }

})