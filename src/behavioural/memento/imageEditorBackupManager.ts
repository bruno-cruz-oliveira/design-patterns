import { IMemento } from './memento.interface';
import { ImageEditor } from './imageEditor';

export class ImageEditorBackupManager {
  private mementos: IMemento[] = [];

  constructor(private readonly imageEditor: ImageEditor) {}

  backup(): void {
    console.log(`Backup: saving the ImageEditor state`);
    this.mementos.push(this.imageEditor.save());
  }

  undo(): void {
    const memento = this.mementos.pop();

    if (!memento) {
      console.log('Backup: No mementos');
      return;
    }

    this.imageEditor.restore(memento);
    console.log(`Backup: ${memento.getName()} was restored successfully`);
  }

  showMementos(): void {
    for (const memento of this.mementos) {
      console.log(memento);
    }
  }
}
