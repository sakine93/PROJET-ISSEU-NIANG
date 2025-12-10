import { Component, Input } from '@angular/core';
import { ModalController, NavParams, ToastController } from '@ionic/angular';
import { PostProvider } from '../../providers/post-provider';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modal-item',
  templateUrl: './modal-item.component.html',
  styleUrls: ['./modal-item.component.scss'],
})
export class ModalItemComponent   {
  @Input() item: any; // Vous pouvez passer l'objet item à partir de votre page
  item_id: string;
  category: string;
  type_or: string;
  reference: string = '';
  poids: number = 0;
  constructor(private modalController: ModalController,
    public toastController: ToastController,
    private postPvdr: PostProvider,
    private navParams: NavParams,
    private router: Router,
    ) {
        // Récupérer les paramètres du modal
    this.item_id = this.navParams.get('item_id');
    this.category = this.navParams.get('category');
    this.type_or = this.navParams.get('type_or');
     }

  fermerModal = () => {
    this.modalController.dismiss();
  }
  valider() {
    // Ajoutez votre logique ici pour utiliser la référence et le poids
    console.log('Référence:', this.reference);
    console.log('Poids:', this.poids);

    // Fermez le modal
    this.modalController.dismiss();
  }

  async updateProsesItems() {
    // Vérifier que le poids n'est pas nul et est compris entre 0 et 250
    if (this.poids === null || isNaN(this.poids) || this.poids < 0 || this.poids > 250) {
      const toast = await this.toastController.create({
        message: 'Veuillez entrer un poids valide entre 0 et 250 g.',
        duration: 2000
      });
      toast.present();
    } else {
      // Continuer avec la mise à jour si le poids est valide
      let body = {
        aksi: 'updateitems',
        item_id: this.item_id,
        poids: this.poids,
        // pic_filename : name,
      };
  
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
        var alertpesan = data.msg;
        if (data.success) {
          this.router.navigate(['/barcodes']);
          const toast = await this.toastController.create({
            message: 'Barcode mise à jour avec succès',
            duration: 500
          });
          toast.present();
          this.fermerModal();
        } else {
          const toast = await this.toastController.create({
            message: alertpesan,
            duration: 1000
          });
        }
      });
    }
  }



}
