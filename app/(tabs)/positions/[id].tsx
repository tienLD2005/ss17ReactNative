import { usePositionDetail } from "@/hooks/usePositions";
import { useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function PositionDetailScreen() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { id } = useLocalSearchParams<{ id: string }>();
    const positionId = Number(id);

    // ✅ Gọi custom hook lấy chi tiết vị trí
    const { data: positionDetail, isLoading, isError } = usePositionDetail(positionId);

    if (isLoading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    if (isError)
        return (
            <Text style={styles.errorText}>Không thể tải thông tin vị trí.</Text>
        );

    if (!positionDetail)
        return <Text style={styles.errorText}>Không tìm thấy vị trí.</Text>;

    const isActive = positionDetail.positionStatus === "ACTIVE";

    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Tên vị trí</Text>
                <Text style={styles.valueName}>{positionDetail.positionName}</Text>

                <Text style={styles.label}>Mô tả</Text>
                <Text style={styles.valueDescription}>
                    {positionDetail.description || "(Không có mô tả)"}
                </Text>

                <Text style={styles.label}>Trạng thái</Text>
                <Text
                    style={[
                        styles.valueStatus,
                        { color: isActive ? "#2F855A" : "#C53030" },
                    ]}
                >
                    {isActive ? "Đang hoạt động" : "Không hoạt động"}
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
    card: {
        backgroundColor: "white",
        padding: 25,
        borderRadius: 15,
        elevation: 3,
    },
    label: { fontSize: 16, color: "gray", marginTop: 20 },
    valueName: { fontSize: 28, fontWeight: "bold", color: "#2D3748" },
    valueDescription: { fontSize: 16, color: "#4A5568", lineHeight: 24 },
    valueStatus: { fontSize: 20, fontWeight: "bold" },
    errorText: { textAlign: "center", marginTop: 50, fontSize: 18, color: "red" },
});