import Image from 'next/image';
import styles from './sobreMim.module.css';
import Header from '../components/header/index';

export default function SobreMim() {
  return (
    <>
      <Header />
      <div className={styles.container}>
      <h1 className={styles.title}>Sobre Mim</h1>
      <div className={styles.profileBox}>
        <div className={styles.imgBox}>
          
         
          <Image
            src="/images/annaPerfil.jpg"
            alt="Foto de Anna Fiochi"
            width={220}
            height={300}
            className={styles.profileImg}
          />
          
        </div>
        <div className={styles.textBox}>
          <h2 className={styles.name}>Anna Fiochi</h2>
          <p className={styles.bio}>
            Olá! Meu nome é <span className={styles.highlight}>Anna Fiochi</span>, tenho 17 anos e sou apaixonada por leitura e tecnologia. 
            Atualmente estudo no <span className={styles.highlight}>SENAI</span>, onde desenvolvo minhas habilidades em programação e design.
          </p>
          <p className={styles.bio}>
            Como uma leitora voraz, sempre senti a necessidade de ter um espaço organizado e bonito para gerenciar meus livros. 
            Foi pensando nisso que criei este site unindo minha paixão pela leitura com meus conhecimentos em desenvolvimento web.
          </p>
          <p className={styles.bio}>
            Aqui você encontra funcionalidades pensadas por uma leitora, para leitores. Espero que este espaço seja tão útil 
            para você quanto é para mim! 📚
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
