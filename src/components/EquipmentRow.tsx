// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void
//   - ปุ่มเรียกฟังก์ชันที่รับมา เช่น onClick={() => onBorrow(item.id)}

import type { Equipment } from "../types";
import "./EquipmentRow.css";

type EquipmentRowProps = {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: EquipmentRowProps) {
  const isAvailable = item.status === "available";

  return (
    <li
      className={`equipment-row ${
        isAvailable ? "available" : "borrowed"
      }`}
    >
      <div>
        <h3>{item.name}</h3>

        <p>
          สถานะ:{" "}
          {isAvailable
            ? "ว่าง"
            : `ถูกยืมโดย ${item.borrowedBy ?? ""}`}
        </p>
      </div>

      <div className="actions">
        {isAvailable ? (
          <button onClick={() => onBorrow(item.id)}>
            ยืม
          </button>
        ) : (
          <button onClick={() => onReturn(item.id)}>
            คืน
          </button>
        )}

        <button onClick={() => onRemove(item.id)}>
          ลบ
        </button>
      </div>
    </li>
  );
}
