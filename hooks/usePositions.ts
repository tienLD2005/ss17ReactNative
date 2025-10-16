import {
    createPosition,
    deletePositionById,
    getAllPosition,
    getPositionDetail,
    updatePositionById,
} from "@/apis/position.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";

/* 🟢 Lấy danh sách vị trí */
export function usePositionsList() {
    return useQuery({
        queryKey: ["positions"],
        queryFn: getAllPosition,
    });
}

/* 🟢 Lấy chi tiết 1 vị trí */
export function usePositionDetail(id: number) {
    return useQuery({
        queryKey: ["position", id],
        queryFn: () => getPositionDetail(id),
        enabled: !!id,
    });
}

/* 🟢 Tạo mới vị trí */
export function useCreatePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createPosition,
        onSuccess: () => {
            Alert.alert("Thành công", "Thêm mới vị trí thành công!");
            queryClient.invalidateQueries({ queryKey: ["positions"] });
        },
    });
}

/* 🟢 Cập nhật vị trí */
export function useUpdatePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: any }) =>
            updatePositionById(id, data),
        onSuccess: () => {
            Alert.alert("Thành công", "Cập nhật vị trí thành công!");
            queryClient.invalidateQueries({ queryKey: ["positions"] });
        },
    });
}

/* 🟢 Xóa vị trí */
export function useDeletePosition() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deletePositionById,
        onSuccess: () => {
            Alert.alert("Thành công", "Xóa vị trí thành công");
            queryClient.invalidateQueries({ queryKey: ["positions"] });
        },
    });
}


export const useTogglePositionStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            const current = queryClient.getQueryData<any>(["positions"]);
            const updated = current?.map((p: any) =>
                p.id === id
                    ? {
                        ...p,
                        positionStatus: p.positionStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                    }
                    : p
            );
            queryClient.setQueryData(["positions"], updated);
        },
    });
};