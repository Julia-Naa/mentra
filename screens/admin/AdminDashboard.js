import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch, apiPost, apiDelete } from "../../api/client";
import { useAuth } from "../../context/AuthContext";

const TABS = [
  { key: "overview", label: "Overview", icon: "grid-outline" },
  { key: "practitioners", label: "Practitioners", icon: "people-outline" },
  { key: "resources", label: "Resources", icon: "book-outline" },
];

export default function AdminDashboard({ onLogout }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [metrics, setMetrics] = useState(null);
  const [practitioners, setPractitioners] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(() => {
    setLoading(true);
    Promise.all([
      apiGet("/admin/metrics").then((r) => setMetrics(r.metrics)),
      apiGet("/admin/practitioners").then((r) => setPractitioners(r.practitioners)),
      apiGet("/resources").then((r) => setResources(r.resources)),
    ]).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const setVerified = async (id, verified) => {
    setPractitioners((prev) => prev.map((p) => (p.id === id ? { ...p, verified } : p)));
    try {
      await apiPatch(`/admin/practitioners/${id}/verify`, { verified });
      loadAll();
    } catch {
      loadAll();
    }
  };

  const deleteResource = async (id) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
    try {
      await apiDelete(`/resources/${id}`);
    } catch {
      loadAll();
    }
  };

  return (
    <View style={styles.container}>
      {!isMobile && (
        <View style={styles.sidebar}>
          <View style={styles.logoContainer}>
            <Image source={require("../../assets/images/mentra-logo.png")} style={styles.logo} />
          </View>

          <View style={styles.sidebarContent}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab.key}
                style={[styles.sidebarItem, activeTab === tab.key && styles.sidebarItemActive]}
                onPress={() => setActiveTab(tab.key)}
              >
                <Ionicons name={tab.icon} size={22} color={activeTab === tab.key ? "#17345F" : "#70819D"} />
                <Text style={[styles.sidebarText, activeTab === tab.key && styles.sidebarTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}

            <View style={styles.sidebarSpacer} />

            <TouchableOpacity style={styles.sidebarItem} onPress={onLogout}>
              <Ionicons name="log-out-outline" size={22} color="#EF5350" />
              <Text style={[styles.sidebarText, styles.sidebarTextDanger]}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View style={styles.mainContent}>
        <View style={styles.topBar}>
          <Text style={styles.topBarTitle}>{TABS.find((t) => t.key === activeTab)?.label}</Text>
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Ionicons name="person" size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.userName}>{user?.name}</Text>
              <Text style={styles.userRole}>Administrator</Text>
            </View>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {loading ? (
            <ActivityIndicator size="large" color="#4CC9C0" style={{ marginTop: 60 }} />
          ) : (
            <>
              {activeTab === "overview" && <Overview metrics={metrics} />}
              {activeTab === "practitioners" && (
                <PractitionersQueue practitioners={practitioners} onSetVerified={setVerified} />
              )}
              {activeTab === "resources" && (
                <ResourcesPanel resources={resources} onDelete={deleteResource} onCreated={loadAll} />
              )}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

function Overview({ metrics }) {
  if (!metrics) return null;
  const cards = [
    { label: "Students", value: metrics.totalStudents, icon: "school-outline" },
    { label: "Verified Practitioners", value: metrics.verifiedTherapists, icon: "checkmark-circle-outline" },
    { label: "Pending Verification", value: metrics.pendingTherapists, icon: "hourglass-outline" },
    { label: "Appointments", value: metrics.totalAppointments, icon: "calendar-outline" },
    { label: "Resources", value: metrics.totalResources, icon: "book-outline" },
    { label: "Support Tickets", value: metrics.totalSupportTickets, icon: "chatbox-ellipses-outline" },
  ];
  return (
    <View style={styles.cardGrid}>
      {cards.map((c) => (
        <View key={c.label} style={styles.metricCard}>
          <Ionicons name={c.icon} size={22} color="#4CC9C0" />
          <Text style={styles.metricValue}>{c.value}</Text>
          <Text style={styles.metricLabel}>{c.label}</Text>
        </View>
      ))}
    </View>
  );
}

function PractitionersQueue({ practitioners, onSetVerified }) {
  if (practitioners.length === 0) {
    return <Text style={styles.emptyText}>No practitioner accounts yet.</Text>;
  }
  return (
    <View>
      {practitioners.map((p) => (
        <View key={p.id} style={styles.row}>
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>{p.name}</Text>
            <Text style={styles.rowSubtitle}>{p.email}</Text>
            {!!p.title && <Text style={styles.rowSubtitle}>{p.title}</Text>}
          </View>
          <View
            style={[styles.statusBadge, p.verified ? styles.statusVerified : styles.statusPending]}
          >
            <Text style={[styles.statusText, p.verified ? styles.statusTextVerified : styles.statusTextPending]}>
              {p.verified ? "Verified" : "Pending"}
            </Text>
          </View>
          {p.verified ? (
            <TouchableOpacity style={styles.actionButtonOutline} onPress={() => onSetVerified(p.id, false)}>
              <Text style={styles.actionButtonOutlineText}>Revoke</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.actionButton} onPress={() => onSetVerified(p.id, true)}>
              <Text style={styles.actionButtonText}>Approve</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
}

function ResourcesPanel({ resources, onDelete, onCreated }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!title.trim() || !body.trim()) {
      setError("Title and description are required.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await apiPost("/resources", { title, body, url: url || undefined, category: category || undefined });
      setTitle("");
      setBody("");
      setUrl("");
      setCategory("");
      onCreated();
    } catch (e) {
      setError(e.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View>
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Add a resource</Text>
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Description"
          value={body}
          onChangeText={setBody}
          multiline
        />
        <TextInput style={styles.input} placeholder="Category (optional)" value={category} onChangeText={setCategory} />
        <TextInput style={styles.input} placeholder="Link URL (optional)" value={url} onChangeText={setUrl} />
        <TouchableOpacity style={styles.actionButton} onPress={handleCreate} disabled={submitting}>
          {submitting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.actionButtonText}>Add Resource</Text>}
        </TouchableOpacity>
      </View>

      {resources.map((r) => (
        <View key={r.id} style={styles.row}>
          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>{r.title}</Text>
            <Text style={styles.rowSubtitle}>{r.category || r.type}</Text>
          </View>
          <TouchableOpacity style={styles.actionButtonOutline} onPress={() => onDelete(r.id)}>
            <Text style={styles.actionButtonOutlineText}>Delete</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#F8FCFC" },
  sidebar: { width: 240, backgroundColor: "#FFFFFF", borderRightWidth: 1, borderRightColor: "#EEF2F2" },
  logoContainer: { paddingHorizontal: 24, paddingVertical: 28 },
  logo: { width: 110, height: 40, resizeMode: "contain" },
  sidebarContent: { paddingHorizontal: 14, flex: 1 },
  sidebarSpacer: { flex: 1, minHeight: 20 },
  sidebarItem: {
    flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12,
    paddingHorizontal: 12, borderRadius: 10, marginBottom: 4,
  },
  sidebarItemActive: { backgroundColor: "#EAFBF9" },
  sidebarText: { fontSize: 14.5, color: "#70819D", fontWeight: "500" },
  sidebarTextActive: { color: "#17345F", fontWeight: "700" },
  sidebarTextDanger: { color: "#EF5350" },

  mainContent: { flex: 1 },
  topBar: {
    height: 76, flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 32, borderBottomWidth: 1, borderBottomColor: "#EEF2F2", backgroundColor: "#FFFFFF",
  },
  topBarTitle: { fontSize: 20, fontWeight: "700", color: "#17345F" },
  userInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  userAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#4CC9C0", alignItems: "center", justifyContent: "center" },
  userName: { fontSize: 14, fontWeight: "700", color: "#17345F" },
  userRole: { fontSize: 12, color: "#8192AA" },

  content: { padding: 32, maxWidth: 900 },

  cardGrid: { flexDirection: "row", flexWrap: "wrap", gap: 16 },
  metricCard: {
    width: 200, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 20,
    borderWidth: 1, borderColor: "#EEF2F2", gap: 6,
  },
  metricValue: { fontSize: 26, fontWeight: "700", color: "#17345F" },
  metricLabel: { fontSize: 13, color: "#8192AA" },

  row: {
    flexDirection: "row", alignItems: "center", gap: 14,
    backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: "#EEF2F2",
  },
  rowInfo: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: "700", color: "#17345F" },
  rowSubtitle: { fontSize: 13, color: "#70819D" },

  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  statusVerified: { backgroundColor: "#E8F8F5" },
  statusPending: { backgroundColor: "#FFF6E5" },
  statusText: { fontSize: 12, fontWeight: "700" },
  statusTextVerified: { color: "#20A995" },
  statusTextPending: { color: "#D6920A" },

  actionButton: { backgroundColor: "#4CC9C0", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  actionButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" },
  actionButtonOutline: { borderWidth: 1, borderColor: "#EF5350", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  actionButtonOutlineText: { color: "#EF5350", fontSize: 13, fontWeight: "700" },

  formCard: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: "#EEF2F2", gap: 10 },
  formTitle: { fontSize: 16, fontWeight: "700", color: "#17345F", marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#DDE7E7", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: "#172B4D", backgroundColor: "#FAFEFE" },
  textarea: { height: 80, textAlignVertical: "top" },
  errorText: { color: "#DC2626", fontSize: 13 },
  emptyText: { color: "#8192AA", fontSize: 14, textAlign: "center", marginTop: 40 },
});
