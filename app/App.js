import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.backButton}>← Lector de Códigos</Text>
        </View>

        {/* Main Card */}
        <View style={styles.mainCard}>
          {/* Logo and Title */}
          <View style={styles.logoSection}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoEmoji}>🔑</Text>
            </View>
            <View style={styles.titleSection}>
              <Text style={styles.title}>EcoCombustible</Text>
              <Text style={styles.subtitle}>Panel operativo en tiempo real</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.darkModeButton}>
              <Text style={styles.moonIcon}>🌙</Text>
              <Text style={styles.darkModeText}>Oscuro</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exitButton}>
              <Text style={styles.exitIcon}>🚪</Text>
              <Text style={styles.exitText}>Salir</Text>
            </TouchableOpacity>
          </View>

          {/* Features */}
          <View style={styles.features}>
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>⚡</Text>
              <Text style={styles.featureText}>Alertas IA y trazabilidad inmediata</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>📊</Text>
              <Text style={styles.featureText}>Consumo y auditorías siempre visibles</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>🛡️</Text>
              <Text style={styles.featureText}>Prioridades claras para tomar acción</Text>
            </View>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, styles.stationCard]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>⛽</Text>
              </View>
              <Text style={styles.statNumber}>733</Text>
              <Text style={styles.statLabel}>Estaciones activas</Text>
            </View>

            <View style={[styles.statCard, styles.auditCard]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>✓</Text>
              </View>
              <Text style={styles.statNumber}>Total de auditorías</Text>
            </View>
          </View>

          {/* Complaints Card */}
          <View style={[styles.statCard, styles.complaintsCard]}>
            <View style={styles.statIconContainer}>
              <Text style={styles.statIcon}>⚠️</Text>
            </View>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Denuncias pendientes</Text>
          </View>
        </View>

        {/* Active Alerts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alertas activas</Text>
          <Text style={styles.sectionSubtitle}>Ir directo a lo importante</Text>

          <TouchableOpacity style={styles.outlineButton}>
            <Text style={styles.outlineButtonIcon}>🔑</Text>
            <Text style={styles.outlineButtonText}>Cambiar contraseña</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineButton}>
            <Text style={styles.outlineButtonIcon}>🔔</Text>
            <Text style={styles.outlineButtonText}>Notificaciones</Text>
          </TouchableOpacity>

          <View style={styles.alertCardsRow}>
            <View style={[styles.alertCard, styles.complaintsAlertCard]}>
              <View style={styles.alertIconContainer}>
                <Text style={styles.alertIcon}>⚠️</Text>
              </View>
              <Text style={styles.alertNumber}>6</Text>
              <Text style={styles.alertTitle}>Denuncias pendientes</Text>
              <Text style={styles.alertSubtitle}>Revisar casos abiertos</Text>
            </View>

            <View style={[styles.alertCard, styles.auditAlertCard]}>
              <View style={styles.alertIconContainer}>
                <Text style={styles.alertIcon}>✓</Text>
              </View>
              <Text style={styles.alertTitle}>Total de auditorías</Text>
              <Text style={styles.alertSubtitle}>Inspecciones en proceso</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acciones rápidas</Text>
          <Text style={styles.sectionSubtitle}>Entrar directo al punto</Text>

          <View style={styles.quickActionsRow}>
            <TouchableOpacity style={[styles.quickActionCard, styles.mapCard]}>
              <View style={styles.quickActionIconContainer}>
                <Text style={styles.quickActionIcon}>🗺️</Text>
              </View>
              <Text style={styles.quickActionTitle}>Mapa</Text>
              <Text style={styles.quickActionSubtitle}>Riesgo en tiempo real</Text>
              <View style={styles.arrowButton}>
                <Text style={styles.arrowText}>→</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.quickActionCard, styles.stationsCard]}>
              <View style={styles.quickActionIconContainer}>
                <Text style={styles.quickActionIcon}>⛽</Text>
              </View>
              <Text style={styles.quickActionTitle}>Estaciones</Text>
              <Text style={styles.quickActionSubtitle}>Listado y control</Text>
              <View style={styles.arrowButton}>
                <Text style={styles.arrowText}>→</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0f1e',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.8,
  },
  mainCard: {
    backgroundColor: '#1a2942',
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 24,
    marginBottom: 30,
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  logoEmoji: {
    fontSize: 32,
  },
  titleSection: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#8b9ab8',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  darkModeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#243447',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 8,
  },
  moonIcon: {
    fontSize: 18,
  },
  darkModeText: {
    color: '#fff',
    fontSize: 15,
  },
  exitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5555',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  exitIcon: {
    fontSize: 18,
  },
  exitText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  features: {
    gap: 12,
    marginBottom: 24,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureText: {
    color: '#8b9ab8',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
  },
  stationCard: {
    borderColor: '#2d5a6f',
    backgroundColor: 'rgba(45, 90, 111, 0.2)',
  },
  auditCard: {
    borderColor: '#2d6f4e',
    backgroundColor: 'rgba(45, 111, 78, 0.2)',
  },
  complaintsCard: {
    borderColor: '#6f2d3a',
    backgroundColor: 'rgba(111, 45, 58, 0.2)',
  },
  statIconContainer: {
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 24,
  },
  statNumber: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#8b9ab8',
    fontSize: 13,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: '#8b9ab8',
    fontSize: 14,
    marginBottom: 20,
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2d4a6f',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 12,
    marginBottom: 12,
  },
  outlineButtonIcon: {
    fontSize: 20,
  },
  outlineButtonText: {
    color: '#5a9bd5',
    fontSize: 15,
    fontWeight: '600',
  },
  alertCardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  alertCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
  },
  complaintsAlertCard: {
    borderColor: '#6f2d3a',
    backgroundColor: 'rgba(111, 45, 58, 0.15)',
  },
  auditAlertCard: {
    borderColor: '#6f5a2d',
    backgroundColor: 'rgba(111, 90, 45, 0.15)',
  },
  alertIconContainer: {
    marginBottom: 12,
  },
  alertIcon: {
    fontSize: 24,
  },
  alertNumber: {
    color: '#ff5555',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  alertTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  alertSubtitle: {
    color: '#8b9ab8',
    fontSize: 12,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    minHeight: 180,
  },
  mapCard: {
    borderColor: '#2d5a6f',
    backgroundColor: 'rgba(45, 90, 111, 0.15)',
  },
  stationsCard: {
    borderColor: '#2d4a6f',
    backgroundColor: 'rgba(45, 74, 111, 0.15)',
  },
  quickActionIconContainer: {
    marginBottom: 16,
  },
  quickActionIcon: {
    fontSize: 32,
  },
  quickActionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    color: '#8b9ab8',
    fontSize: 13,
    marginBottom: 16,
  },
  arrowButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(90, 155, 213, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2d4a6f',
  },
  arrowText: {
    color: '#5a9bd5',
    fontSize: 18,
    fontWeight: 'bold',
  },
});