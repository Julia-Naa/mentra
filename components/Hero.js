import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function HeroSection({ onSignup }) {
  return (
    <View style={styles.container}>

      {/* LEFT COLUMN */}
      <View style={styles.left}>

        <Text style={styles.title}>
          Support for your{"\n"}
          {" "}
          <Text style={styles.highlight}>
          mind
          </Text>{" "}
          every step of the way.
        </Text>

        <Text style={styles.description}>
          Connect with licensed counsellors and therapists,
          book appointments, chat securely and access helpful
          mental health resources all in one place.
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.primaryButton} onPress={onSignup}>
            <Text style={styles.primaryText}>
              Get Started
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>
              Learn More
            </Text>
          </TouchableOpacity>
        </View>

      </View>

      {/* RIGHT COLUMN */}

      <View style={styles.right}>

        <Image
          source={require("../assets/images/hero.png")}
          style={styles.heroImage}
          resizeMode="cover"
        />

      </View>

    </View>
  );
}



const styles = StyleSheet.create({

container:{
    flexDirection:"row",
    alignItems:"center",

    minHeight: "100vh",

    backgroundColor:"#F8FAFC",
},

left:{
    flex: 1,
    justifyContent: "center",
    paddingLeft: 80,
    paddingRight: 40,
},

right:{
    flex: 1,
    alignItems: "flex-end",
    paddingRight:60,
},



title:{
    fontSize:56,
    fontWeight:"700",
    fontStyle:"italic",
    color:"#222",

    lineHeight:70,
},

highlight:{
    color:"#4CC9C0",
},

description:{
    fontSize:18,
    color:"#666",

    marginTop:25,

    lineHeight:30,
},

buttons:{
    flexDirection:"row",
    marginTop:35,
},

primaryButton:{
    backgroundColor:"#4CC9C0",

    paddingHorizontal:35,
    paddingVertical:18,

    borderRadius:35,

    marginRight:20,
},

primaryText:{
    color:"#fff",
    fontWeight:"600",
},

secondaryButton:{
    borderWidth:1,

    borderColor:"#4CC9C0",

    paddingHorizontal:35,
    paddingVertical:18,

    borderRadius:35,
},

secondaryText:{
    color:"#4CC9C0",
    fontWeight:"600",
},

heroImage:{
    width: "100%",
    height: "100%",
    aspectRatio: 1.4,
}

});