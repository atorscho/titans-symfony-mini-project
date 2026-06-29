import { Button } from '@heroui/react'
import { Icon } from '@iconify/react'

interface EmptyStateProps {
    icon: string
    title: string
    description: string
    actionLabel: string
    onAction: () => void
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
            <Icon icon={icon} className="text-muted size-12" />
            <div>
                <p className="text-foreground text-lg font-medium">{title}</p>
                <p className="text-muted mt-1 text-sm">{description}</p>
            </div>
            <Button variant="primary" onPress={onAction}>
                <Icon icon="gravity-ui:plus" className="mr-2 size-4" />
                {actionLabel}
            </Button>
        </div>
    )
}
