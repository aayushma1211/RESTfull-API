import styles from'./Home.module.css'
export default function Home(props){
    return(
        <article>
            <h1 className={styles.title}>{props.title}</h1>
            <p>Hello my friend i am aayushma Ghale. I am 21 years old and i am studying bachelor in computer engineering. </p>

        </article>
    )
}