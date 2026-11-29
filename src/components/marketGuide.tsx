import { Image, StyleSheet, Text, View } from "react-native";
import { art, Brand } from "./marketUi";
import { theme } from "../theme";

const steps = [
  { image: art.plan, title: "Prepara tu lista",
    detail: "En Mis listas puedes crear o abrir una lista. Toca ⋯ junto a su nombre para renombrarla, cambiarle el color o eliminarla." },
  { image: art.search, title: "Encuentra y añade productos",
    detail: "Abre + Producto y busca por nombre o por alias regional. El catálogo muestra 20 resultados por página. Usa la estrella para guardar favoritos o añade varios productos de una vez." },
  { image: art.price, title: "Controla los precios y el presupuesto",
    detail: "Toca el importe, añade la tienda y elige Usar este precio. Si registras $5 por unidad, 3 unidades suman $15. Si registras $5 por 100 g, el total es $5. Esto aplica también a kg, ml, L y manojos." },
  { image: art.shop, title: "Recorre los pasillos",
    detail: "Despliega el encabezado para ordenar pasillos o fijar un presupuesto. En Modo compra, toca la fila para marcar un producto. Usa Deshacer si fue un error." },
  { image: art.basket, title: "Revisa lo que llevas en el carrito",
    detail: "Abre la cesta flotante para ver las cantidades, la tienda, las notas y el total registrado. Volver a pendientes quita un producto del carrito sin sacarlo de la lista." },
  { image: art.checklist, title: "Oculta o saca un producto",
    detail: "Usa el ojo para dejarlo fuera de esta compra. Puedes recuperarlo desde Ver ocultos. Si quieres retirarlo de la lista, toca la papelera y confirma." },
  { image: art.people, title: "Comparte la compra",
    detail: "Genera un código desde Compartir. La otra persona lo pega en Código de otra lista y toca Unirme a una lista. Para enviar una copia con cantidades, usa Exportar lista y elige PDF o WhatsApp." },
  { image: art.offline, title: "Usa Mercaditox sin conexión",
    detail: "Si el zorro dormido aparece arriba, puedes usar el catálogo y tus listas. Los cambios en listas compartidas ya cargadas se sincronizan automáticamente al volver internet. Los botones que requieren conexión aparecen apagados." },
  { image: art.done, title: "Cierra el mercado",
    detail: "Despliega el encabezado y toca Cerrar mercado. Puedes dejar una nota, revisar los totales en Historial y reutilizar los productos en tu próxima compra." },
];

export function MarketGuide() {
  return <>
    <View style={styles.intro}>
      <Image source={art.help} style={styles.mascot} resizeMode="contain" accessible={false} />
      <Brand />
    </View>
    {steps.map(({ title, detail, image }) => <View key={title} style={styles.card}>
      <Image source={image} style={styles.illustration} resizeMode="contain" accessible={false} />
      <View style={styles.copy}>
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        <Text style={styles.detail}>{detail}</Text>
      </View>
    </View>)}
  </>;
}

const styles = StyleSheet.create({
  intro: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  mascot: { width: 108, height: 108 },
  illustration: { width: 71, height: 71 },
  card: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 12,
    backgroundColor: theme.colors.surface, borderColor: theme.colors.divider, borderWidth: 1 },
  copy: { flex: 1, gap: 4 },
  title: { color: theme.colors.accent, fontSize: 15, fontWeight: "700" },
  detail: { color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
});
