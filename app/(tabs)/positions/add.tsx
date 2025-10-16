import { useCreatePosition } from "@/hooks/usePositions";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import PositionForm from "../../../components/PositionForm";

export default function AddPositionScreen() {
    const router = useRouter();
    const { mutate } = useCreatePosition();

    const handleAddPosition = (data: any) => {
        mutate(data);
        router.back();
    };

    return (
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
            <PositionForm
                onSubmit={handleAddPosition}
                submitButtonText="Thêm vị trí"
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
});