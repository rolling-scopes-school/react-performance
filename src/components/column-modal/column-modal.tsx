import { memo, useCallback, useMemo } from 'react';

import styles from './column-modal.module.css';

type ColumnModalProps = {
  isOpen: boolean;
  availableColumns: string[];
  selectedColumns: string[];
  onToggle: (column: string) => void;
  onClose: () => void;
};

export const ColumnModal = memo(
  ({ isOpen, availableColumns, selectedColumns, onToggle, onClose }: ColumnModalProps) => {
    const selectedColumnSet = useMemo(() => new Set(selectedColumns), [selectedColumns]);

    const handleToggle = useCallback(
      (column: string) => {
        onToggle(column);
      },
      [onToggle]
    );

    if (!isOpen) {
      return null;
    }

    return (
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <h2 className={styles.title}>Select columns to display</h2>
          <div className={styles.columnList}>
            {availableColumns.map((column) => (
              <div key={column} className={styles.columnItem}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedColumnSet.has(column)}
                    onChange={() => handleToggle(column)}
                    className={styles.checkbox}
                  />
                  {column}
                </label>
              </div>
            ))}
          </div>
          <div className={styles.buttonContainer}>
            <button onClick={onClose} className={styles.closeButton}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }
);

ColumnModal.displayName = 'ColumnModal';
