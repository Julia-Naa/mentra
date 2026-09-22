import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TermsModal, PrivacyModal, FAQModal } from "./LegalModals";
import ContactSupportModal from "./ContactSupportModal";

export default function Footer() {
  const [activeModal, setActiveModal] = useState(null); // "terms" | "privacy" | "faq" | "contact" | null

  return (
    <View style={styles.container}>

      {/* Main Footer */}
      <View style={styles.mainFooter}>

        {/* Brand */}
        <View style={styles.brandColumn}>

          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Image
                source={require("../assets/images/mentra-logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

           
          </View>

          <Text style={styles.description}>
            Mental health support made for students.
            Connect with professional support and
            take care of your wellbeing.
          </Text>

          {/* Social Icons */}
          <View style={styles.socialContainer}>

            <TouchableOpacity style={styles.socialButton}>
              <Ionicons
                name="logo-instagram"
                size={19}
                color="#6B7280"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Ionicons
                name="logo-twitter"
                size={19}
                color="#6B7280"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Ionicons
                name="logo-linkedin"
                size={19}
                color="#6B7280"
              />
            </TouchableOpacity>

          </View>

        </View>

        {/* Platform Links */}
        <View style={styles.linkColumn}>

          <Text style={styles.columnTitle}>
            PLATFORM
          </Text>

          <TouchableOpacity>
            <Text style={styles.link}>
              How It Works
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.link}>
              For Students
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.link}>
              For Counsellors
            </Text>
          </TouchableOpacity>

        </View>

        {/* Support Links */}
        <View style={styles.linkColumn}>

          <Text style={styles.columnTitle}>
            SUPPORT
          </Text>

          <TouchableOpacity onPress={() => setActiveModal("faq")}>
            <Text style={styles.link}>
              FAQs
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveModal("contact")}>
            <Text style={styles.link}>
              Contact Us
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveModal("faq")}>
            <Text style={styles.link}>
              Help Center
            </Text>
          </TouchableOpacity>

        </View>

        {/* Contact */}
        <View style={styles.linkColumn}>

          <Text style={styles.columnTitle}>
            CONTACT
          </Text>

          <View style={styles.contactRow}>
            <Ionicons
              name="mail-outline"
              size={18}
              color="#4CC9C0"
            />

            <Text style={styles.contactText}>
              support@mentra.com
            </Text>
          </View>

          <View style={styles.contactRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color="#4CC9C0"
            />

            <Text style={styles.contactText}>
              University Community
            </Text>
          </View>

        </View>

      </View>

      {/* Bottom Footer */}
      <View style={styles.bottomFooter}>

        <Text style={styles.copyright}>
          © 2026 Mentra. All rights reserved.
        </Text>

        <View style={styles.legalLinks}>

          <TouchableOpacity onPress={() => setActiveModal("privacy")}>
            <Text style={styles.legalLink}>
              Privacy Policy
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveModal("terms")}>
            <Text style={styles.legalLink}>
              Terms of Service
            </Text>
          </TouchableOpacity>

        </View>

      </View>

      <TermsModal visible={activeModal === "terms"} onClose={() => setActiveModal(null)} />
      <PrivacyModal visible={activeModal === "privacy"} onClose={() => setActiveModal(null)} />
      <FAQModal visible={activeModal === "faq"} onClose={() => setActiveModal(null)} />
      <ContactSupportModal visible={activeModal === "contact"} onClose={() => setActiveModal(null)} />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 80,
    paddingTop: 70,
  },

  mainFooter: {
    flexDirection: "row",
    justifyContent: "space-between",

    paddingBottom: 60,

    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  brandColumn: {
    width: "32%",
    marginTop: -25,
  },



  logo: {
    width:120,
    height: 100,
   
  },



  description: {
    marginTop: 18,

    fontSize: 15,
    lineHeight: 25,

    color: "#6B7280",

    maxWidth: 300,
  },

  socialContainer: {
    flexDirection: "row",
    marginTop: 25,
  },

  socialButton: {
    width: 38,
    height: 38,
    borderRadius: 19,

    backgroundColor: "#F8FAFC",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 10,
  },

  linkColumn: {
    minWidth: 130,
  },

  columnTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.5,

    color: "#1F2937",

    marginBottom: 20,
  },

  link: {
    fontSize: 15,
    color: "#6B7280",

    marginBottom: 15,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",

    marginBottom: 18,
  },

  contactText: {
    fontSize: 14,
    color: "#6B7280",

    marginLeft: 10,

    maxWidth: 170,
  },

  bottomFooter: {
    minHeight: 70,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  copyright: {
    fontSize: 13,
    color: "#9CA3AF",
  },

  legalLinks: {
    flexDirection: "row",
  },

  legalLink: {
    fontSize: 13,
    color: "#6B7280",

    marginLeft: 25,
  },

});