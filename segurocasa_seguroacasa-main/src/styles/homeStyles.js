import { StyleSheet, Platform, StatusBar } from "react-native";

const homeStyles = StyleSheet.create({
    // Contenedor principal
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA",
        paddingHorizontal: 16,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 16 : 70,
    },
    // Header mejorado
    header: {
        alignItems: "center",
        marginBottom: 20,
        position: 'relative',
    },
    headerIcon: {
        backgroundColor: "#ECFDF5",
        borderRadius: 30,
        padding: 10,
        marginBottom: 8,
    },
    headerIconStyle: {
        fontSize: 40,
        color: "#16A34A",
    },
    // Título principal
    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#166534",
        textAlign: "center",
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: 14,
        color: "#6B7280",
        marginTop: 4,
        textAlign: "center",
    },
    // Tarjeta de bienvenida
    welcomeCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginHorizontal: 8,
        marginTop: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    quickActionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 10,
        marginHorizontal: 8,
        marginBottom: 12,
    },

    quickActionCard: {
        flex: 1,
        backgroundColor: "#ECFDF3",
        borderRadius: 14,
        padding: 12,
        alignItems: "flex-start",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },

    quickCardHeader: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 6,
    },

    quickIcon: {
        padding: 8,
        borderRadius: 12,
        marginBottom: 4,
        alignItems: "center",
        justifyContent: "center",
    },

    quickBadge: {
        minWidth: 26,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: "#166534",
        alignItems: "center",
        justifyContent: "center",
    },

    quickBadgeText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 12,
    },

    quickTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#0F172A",
        marginBottom: 2,
    },

    quickSub: {
        fontSize: 12,
        color: "#4B5563",
    },
    welcomeContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    welcomeGreeting: {
        fontSize: 20,
        fontWeight: "700",
        color: "#166534",
        marginBottom: 4,
    },
    welcomeSubtext: {
        fontSize: 14,
        color: "#6B7280",
    },
    statsContainer: {
        flexDirection: "row",
        gap: 12,
    },
    statBadge: {
        backgroundColor: "#ECFDF5",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
        justifyContent: "center",
        minWidth: 60,
    },
    statIcon: {
        fontSize: 24,
        color: "#16A34A",
        marginBottom: 4,
    },
    statNumber: {
        fontSize: 18,
        fontWeight: "700",
        color: "#166534",
    },
    // Header de la lista
    listHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 8,
        marginBottom: 8,
    },
    listTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#166534",
    },
    listBadge: {
        backgroundColor: "#ECFDF5",
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    listBadgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#16A34A",
    },
    // Subtítulo
    subtitulo: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        paddingVertical: 15,
        borderRadius: 12,
        backgroundColor: "#ECFDF5", // Verde claro
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    activoTexto: {
        fontSize: 14,
        color: "#4CAF50", // Verde para activos
        fontWeight: "bold",
    },
    inactivoTexto: {
        fontSize: 14,
        color: "#E53935", // Rojo para inactivos
        fontWeight: "bold",
    },
    // Tarjeta
    item: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        marginHorizontal: 8,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    // Avatar circular con iniciales
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    avatarText: {
        fontSize: 22,
        fontWeight: "700",
        color: "#FFFFFF",
    },
    // Contenido del item
    itemContent: {
        flex: 1,
    },
    itemHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    itemText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1F2937",
        flex: 1,
    },
    // Badge de estado
    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    activeBadge: {
        backgroundColor: "#D1FAE5",
    },
    inactiveBadge: {
        backgroundColor: "#FEE2E2",
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#16A34A",
        marginRight: 4,
    },
    statusText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#166534",
    },
    // Detalles del item
    itemDetails: {
        flexDirection: "row",
        gap: 16,
    },
    detailItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    detailIcon: {
        fontSize: 16,
        color: "#6B7280",
        marginRight: 4,
    },
    detailText: {
        fontSize: 13,
        color: "#6B7280",
    },
    chevronIcon: {
        fontSize: 24,
        color: "#D1D5DB",
        marginLeft: 8,
    },
    // Empty state
    emptyState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    emptyIconContainer: {
        backgroundColor: "#ECFDF5",
        borderRadius: 40,
        padding: 20,
        marginBottom: 16,
    },
    emptyIcon: {
        fontSize: 48,
        color: "#16A34A",
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#166534",
        marginBottom: 8,
        textAlign: "center",
    },
    emptyDescription: {
        fontSize: 14,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 20,
    },
    // Notificación
    notificacion: {
        backgroundColor: "#16A34A",
        padding: 16,
        borderRadius: 8,
        alignSelf: "center",
        position: "absolute",
        top: 60,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    titulo: {
        fontSize: 18,
        color: "#FFFFFF",
        textAlign: "center",
        fontWeight: "bold",
    },
    // Modal
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        paddingHorizontal: 16,
    },
    modalContent: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        width: "80%",
        maxHeight: "80%",
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#166534",
        marginBottom: 12,
        textAlign: "center",
    },
    modalText: {
        fontSize: 16,
        color: "#555",
        marginBottom: 8,
    },
    cerrarModalBoton: {
        backgroundColor: "#16A34A",
        paddingVertical: 10,
        borderRadius: 8,
        marginTop: 20,
        alignItems: "center",
    },
    cerrarModalTexto: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    abrirMapsBoton: {
        backgroundColor: "#16A34A",
        paddingVertical: 10,
        borderRadius: 8,
        marginTop: 10,
        alignItems: "center",
    },
    abrirMapsTexto: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    // Modal de instrucciones
    instruccionesModal: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 20,
        width: "88%",
        maxWidth: 420,
        maxHeight: "80%",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    instruccionesHeader: {
        alignItems: "center",
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 2,
        borderBottomColor: "#ECFDF5",
    },
    instruccionesIcon: {
        fontSize: 48,
        color: "#16A34A",
        marginBottom: 8,
    },
    instruccionesTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#166534",
        textAlign: "center",
    },
    instruccionesSubtitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 16,
    },
    instruccionItem: {
        flexDirection: "row",
        marginBottom: 14,
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    itemIcon: {
        fontSize: 26,
        color: "#16A34A",
        marginRight: 10,
        marginTop: 0,
        width: 32,
    },
    itemTextWrapper: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#166534",
        marginBottom: 3,
    },
    itemDescription: {
        fontSize: 13,
        color: "#6B7280",
        lineHeight: 18,
    },
    instruccionesButton: {
        backgroundColor: "#16A34A",
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    instruccionesButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700",
    },
    // Modal de Alertas
    alertasOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
    },
    alertasBackdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    alertasModal: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        maxHeight: '75%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    alertasHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 2,
        borderBottomColor: '#F3F4F6',
    },
    alertasHeaderIcon: {
        fontSize: 28,
        color: '#16A34A',
        marginRight: 12,
    },
    alertasHeaderText: {
        flex: 1,
        fontSize: 20,
        fontWeight: '700',
        color: '#166534',
    },
    closeIcon: {
        fontSize: 24,
        color: '#6B7280',
    },
    alertasScroll: {
        flexGrow: 1,
        marginBottom: 8,
    },
    alertasScrollContent: {
        paddingBottom: 12,
    },
    alertasList: {
        marginBottom: 16,
    },
    alertaItem: {
        flexDirection: 'row',
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#16A34A',
    },
    alertaIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    alertaItemIcon: {
        fontSize: 24,
    },
    alertaContent: {
        flex: 1,
    },
    alertaTipo: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: 6,
        textTransform: 'uppercase',
    },
    alertaHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    alertaTitulo: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111827',
        flex: 1,
    },
    alertaHora: {
        fontSize: 12,
        color: '#6B7280',
        marginLeft: 8,
    },
    alertaMensaje: {
        fontSize: 13,
        color: '#4B5563',
        lineHeight: 18,
    },
    alertaConductor: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '500',
        marginTop: 6,
        fontStyle: 'italic',
    },
    alertasCloseButton: {
        backgroundColor: '#16A34A',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#16A34A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    alertasCloseButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default homeStyles;

