import { StyleSheet, Platform, StatusBar } from "react-native";

const mapStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 12 : 50,
        paddingBottom: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    backButton: {
        padding: 8,
    },
    headerTextContainer: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#166534',
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 2,
    },
    headerPlaceholder: {
        width: 40,
    },
    // Mapa
    map: {
        flex: 1,
        width: '100%',
    },
    // Marcadores personalizados
    markerHome: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 8,
        borderWidth: 3,
        borderColor: '#16A34A',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    markerBus: {
        backgroundColor: '#16A34A',
        borderRadius: 25,
        padding: 8,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 5,
    },
    // Tarjeta de información del viaje
    infoCard: {
        position: 'absolute',
        top: Platform.OS === "android" ? StatusBar.currentHeight + 80 : 120,
        left: 16,
        right: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    infoTextContainer: {
        marginLeft: 10,
    },
    infoLabel: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '500',
    },
    infoValue: {
        fontSize: 16,
        color: '#166534',
        fontWeight: '700',
        marginTop: 2,
    },
    infoDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 16,
    },
    // Tarjeta de seguimiento
    trackingCard: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    trackingIndicator: {
        position: 'relative',
        marginRight: 12,
    },
    pulseCircle: {
        position: 'absolute',
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#16A34A',
        opacity: 0.3,
        top: -4,
        left: -4,
    },
    pulseActive: {
        opacity: 0.5,
    },
    trackingTextContainer: {
        flex: 1,
    },
    trackingTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#166534',
    },
    trackingSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    // Botón de centrar
    centerButton: {
        position: 'absolute',
        bottom: 120,
        right: 16,
        backgroundColor: '#16A34A',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
});

export default mapStyles;