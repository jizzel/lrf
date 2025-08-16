import Link from "next/link";
import Button from "@mui/material/Button";
import styles from "./page.module.css";

export default function Home() {
    return (
        <div className={styles.page} style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
            <main className={styles.main}>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    component={Link}
                    href="/requests/new"
                >
                    Create Leave Request
                </Button>
            </main>
        </div>
    );
}
