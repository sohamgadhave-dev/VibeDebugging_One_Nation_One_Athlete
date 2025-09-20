import React, { useState, useMemo } from 'react';
import { useDebounce } from '../helpers/useDebounce';
import { useCoaches } from '../helpers/useCoaches';
import { Input } from './Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './Select';
import { Button } from './Button';
import { Skeleton } from './Skeleton';
import { Search, UserSearch, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CoachFinder.module.css';

const specializations = ['Strength & Conditioning', 'Nutrition', 'Sports Psychology', 'Athletics', 'Swimming'];

const CoachCardSkeleton = () => (
    <div className={styles.coachCard}>
        <Skeleton style={{ width: '4rem', height: '4rem', borderRadius: '50%' }} />
        <div className={styles.coachInfo}>
            <Skeleton style={{ height: '1.25rem', width: '120px', marginBottom: 'var(--spacing-2)' }} />
            <Skeleton style={{ height: '1rem', width: '90px' }} />
        </div>
        <Skeleton style={{ height: '2.5rem', width: '100px', marginLeft: 'auto' }} />
    </div>
);

export const CoachFinder = ({ className }: { className?: string }) => {
    const [search, setSearch] = useState('');
    const [debouncedSearch] = useDebounce(search, 500);
    const [specialization, setSpecialization] = useState<string | undefined>();
    const [page, setPage] = useState(1);

    const filters = useMemo(() => ({
        search: debouncedSearch,
        specialization,
        page,
        limit: 5,
    }), [debouncedSearch, specialization, page]);

    const { data, isFetching, error } = useCoaches(filters);

    const handleSpecializationChange = (value: string) => {
        setPage(1);
        setSpecialization(value === '__empty' ? undefined : value);
    };

    const totalPages = data?.pagination.totalPages ?? 1;

    return (
        <div className={`${styles.container} ${className || ''}`}>
            <header className={styles.header}>
                <h2 className={styles.title}>Find a Coach</h2>
                <p className={styles.subtitle}>Connect with experienced coaches to guide your journey.</p>
            </header>

            <div className={styles.filters}>
                <div className={styles.searchInputWrapper}>
                    <Search className={styles.searchIcon} size={18} />
                    <Input
                        type="search"
                        placeholder="Search by name or bio..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <Select onValueChange={handleSpecializationChange} value={specialization ?? '__empty'}>
                    <SelectTrigger className={styles.selectTrigger}>
                        <SelectValue placeholder="All Specializations" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="__empty">All Specializations</SelectItem>
                        {specializations.map(spec => (
                            <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className={styles.coachList}>
                {isFetching && !data ? (
                    Array.from({ length: 5 }).map((_, i) => <CoachCardSkeleton key={i} />)
                ) : error ? (
                    <div className={styles.messageContainer}>
                        <AlertCircle className={styles.messageIconError} />
                        <p>Could not load coaches. Please try again later.</p>
                    </div>
                ) : data?.data.length === 0 ? (
                    <div className={styles.messageContainer}>
                        <UserSearch className={styles.messageIcon} />
                        <p>No coaches found matching your criteria.</p>
                    </div>
                ) : (
                    data?.data.map(coach => (
                        <div key={coach.id} className={styles.coachCard}>
                            <img src={coach.avatarUrl || '/default-avatar.svg'} alt={coach.displayName} className={styles.avatar} />
                            <div className={styles.coachInfo}>
                                <h3 className={styles.coachName}>{coach.displayName}</h3>
                                <p className={styles.coachSpec}>{coach.specialization}</p>
                            </div>
                            <Button
                                variant={coach.isConnected ? 'secondary' : 'primary'}
                                disabled={coach.isConnected}
                                className={styles.connectButton}
                            >
                                {coach.isConnected ? 'Connected' : 'Connect'}
                            </Button>
                        </div>
                    ))
                )}
            </div>

            {data && data.pagination.total > 0 && (
                <div className={styles.pagination}>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >
                        <ChevronLeft size={16} />
                        Previous
                    </Button>
                    <span className={styles.pageInfo}>
                        Page {page} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                    >
                        Next
                        <ChevronRight size={16} />
                    </Button>
                </div>
            )}
        </div>
    );
};