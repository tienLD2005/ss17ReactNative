import PositionForm from "@/components/PositionForm";
import { usePositionDetail, useUpdatePosition } from "@/hooks/usePositions";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text } from "react-native";

export default function EditPositionScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const positionId = Number(id);

    const { data, isLoading } = usePositionDetail(positionId);
    const { mutate, isPending } = useUpdatePosition();

    if (isLoading || isPending) return <ActivityIndicator size="large" />;
    if (!data) return <Text>Không tìm thấy vị trí</Text>;

    const detail = data.data || data; // tuỳ theo API trả về

    const handleUpdate = (formData: any) => {
        mutate({ id: positionId, data: formData });
        router.back();
    };

    return (
        <ScrollView>
            <PositionForm
                initialValues={{
                    positionName: detail.positionName,
                    description: detail.description,
                    positionStatus: detail.positionStatus,
                }}
                onSubmit={handleUpdate}
                submitButtonText="Cập nhật"
            />
        </ScrollView>
    );
}