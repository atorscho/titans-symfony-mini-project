import { Button, Modal, useOverlayState } from '@heroui/react'
import { Icon } from '@iconify/react'

interface DeleteConfirmProps {
    state: ReturnType<typeof useOverlayState>
    entityName: string
    itemTitle: string
    onConfirm: () => void
}

export function DeleteConfirm({ state, entityName, itemTitle, onConfirm }: DeleteConfirmProps) {
    return (
        <Modal state={state}>
            <Modal.Backdrop>
                <Modal.Container size="sm">
                    <Modal.Dialog>
                        <Modal.Header>
                            <Modal.Icon className="text-danger">
                                <Icon icon="gravity-ui:trash-bin" className="size-5" />
                            </Modal.Icon>
                            <Modal.Heading>Delete {entityName}</Modal.Heading>
                            <Modal.CloseTrigger />
                        </Modal.Header>
                        <Modal.Body>
                            <p className="text-muted text-sm">
                                Are you sure you want to delete{' '}
                                <span className="text-foreground font-medium">"{itemTitle}"</span>? This action cannot
                                be undone.
                            </p>
                        </Modal.Body>
                        <Modal.Footer className="flex justify-end gap-3">
                            <Button variant="ghost" onPress={() => state.close()}>
                                Cancel
                            </Button>
                            <Button variant="danger-soft" onPress={onConfirm}>
                                Delete
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}
