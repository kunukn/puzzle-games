import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  /* Says what is deleted: one game's progress, or every game's. */
  question: string;
  onDelete: () => void;
};

/*
 * Deletes saved progress after a question, since it can't be undone. The
 * dialog starts on "Keep", and a tap beside it doesn't close it (0001).
 */
export function DeleteProgress({ question, onDelete }: Props) {
  const { t } = useTranslation();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="xl" className="w-full">
          <Trash2 aria-hidden />
          {t("common.deleteProgress.button")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm" className="w-[calc(100%-2rem)]">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2 aria-hidden className="text-destructive" />
          </AlertDialogMedia>
          <AlertDialogTitle>{question}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("common.deleteProgress.warning")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="xl">
            {t("common.deleteProgress.keep")}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            size="xl"
            onClick={() => {
              onDelete();
              // An open game starts afresh, with the settings closed.
              window.location.reload();
            }}
          >
            {t("common.deleteProgress.delete")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
