import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { v4 as uuidv4 } from "uuid"
import { Button } from "@/components/ui/button.tsx"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.tsx"
import { Input } from "@/components/ui/input.tsx"
import { Textarea } from "@/components/ui/textarea.tsx"
import { toast } from "sonner"
import type { Scene } from "@/model/Scene.ts"
import { useAddScene, useUpdateScene } from "@/hooks/useScenes.ts"
import { useEffect } from "react"
import {useUser} from "@/context/UserContext.tsx";


interface SceneFormProps {
    closeForm: () => void
    scene?: Scene
}

const sceneFormSchema = z.object({
    name: z.string().min(1, "Scene name is required"),
    description: z.string().optional(),
    image: z.string().optional(),
})

type SceneFormValues = z.infer<typeof sceneFormSchema>

export function SceneForm({ closeForm, scene }: SceneFormProps) {
    const { addScene } = useAddScene()
    const { updateScene } = useUpdateScene()
    const {user} = useUser()

    const form = useForm<SceneFormValues>({
        resolver: zodResolver(sceneFormSchema),
        defaultValues: {
            name: scene?.name ?? "",
            description: scene?.description ?? "",
            image: scene?.image ?? "",
        },
    })

    // Reset form als de scene prop verandert
    useEffect(() => {
        form.reset({
            name: scene?.name ?? "",
            description: scene?.description ?? "",
            image: scene?.image ?? "",
        })
    }, [scene, form])

    function onSubmit(values: SceneFormValues) {
        if (scene) {
            const updatedScene: Scene = {
                id: scene.id,
                name: values.name,
                description: values.description ?? "",
                image: values.image ?? "",
                controls: scene.controls,
                isActive: scene.isActive,
                isGlobal: scene.isGlobal,
            }

            updateScene(updatedScene)
            toast.success("Scene updated!", {
                description: `Scene "${updatedScene.name}" has been updated.`,
            })
        } else {
            const newScene: Scene = {
                id: uuidv4(),
                name: values.name,
                description: values.description ?? "",
                image: values.image ?? "",
                controls: [],
                isActive: false,
                isGlobal: user?.role === "admin"
            }

            addScene(newScene)
            toast.success("Scene added!", {
                description: `Scene "${newScene.name}" has been created.`,
            })
        }

        closeForm()
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Scene Name*</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Movie Night" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Scene Image URL</FormLabel>
                            <FormControl>
                                <Input
                                    type="url"
                                    placeholder="https://example.com/image.jpg"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description (optional)</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Optional description" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={closeForm}>
                        Cancel
                    </Button>
                    <Button type="submit">{scene ? "Save Changes" : "Add Scene"}</Button>
                </div>
            </form>
        </Form>
    )
}
