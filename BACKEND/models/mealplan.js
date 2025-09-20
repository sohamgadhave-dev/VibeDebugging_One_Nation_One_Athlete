import React from 'react';
import { type Selectable } from 'kysely';
import { type MealEntries } from '../helpers/schema';
import { Button } from './Button';
import { Clock, Edit, Trash2, Flame, Activity } from 'lucide-react';
import styles from './MealCard.module.css';

export type Meal = Selectable<MealEntries>;

interface MealCardProps {
  meal: Meal;
  onEdit: (meal: Meal) => void;
  onDelete: (mealId: number) => void;
  className?: string;
}

export const MealCard = ({ meal, onEdit, onDelete, className }: MealCardProps) => {
  const {
    id,
    mealName,
    mealType,
    mealTime,
    calories,
    proteinGrams,
    carbsGrams,
    fatGrams,
  } = meal;

  return (
    <div className={`${styles.card} ${className || ''}`}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <span className={styles.mealType}>{mealType}</span>
          <h4 className={styles.title}>{mealName}</h4>
        </div>
        <div className={styles.actions}>
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(meal)}>
            <Edit size={14} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className={styles.deleteButton}
            onClick={() => onDelete(id)}
          >
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      <div className={styles.details}>
        {mealTime && (
          <div className={styles.detailItem}>
            <Clock size={14} className={styles.icon} />
            <span>{mealTime}</span>
          </div>
        )}
        <div className={styles.detailItem}>
          <Flame size={14} className={styles.icon} />
          <span>{calories ?? 0} kcal</span>
        </div>
      </div>

      <div className={styles.macros}>
        <Activity size={14} className={styles.icon} />
        <div className={styles.macroPill}>P: {Number(proteinGrams) || 0}g</div>
        <div className={styles.macroPill}>C: {Number(carbsGrams) || 0}g</div>
        <div className={styles.macroPill}>F: {Number(fatGrams) || 0}g</div>
      </div>
    </div>
  );
};