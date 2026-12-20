import { app } from '../data/app';
import { Icon } from './Icon';
export function Download({ compact=false }:{compact?:boolean}) {return <a className="button primary" href={app.download} download="DINO_MODE_1_0_4.apk"><Icon name="download"/>{compact?'Baixar APK':'Baixar para Android'}</a>;}
