// Vuelca una región del mapa en ASCII: cargo run --example dump -- <nivel> <c0> <r0> <c1> <r1>
use plomero_engine::gen::build_realm_world;
fn main() {
    let a: Vec<i32> = std::env::args()
        .skip(1)
        .map(|x| x.parse().unwrap())
        .collect();
    let w = build_realm_world(a[0] as usize);
    let chars = b".dsBgo*n|cRwrb^M=CiTmxlSKGPk#@AvzhpQqLlDdUuTtNnFfJjIiVY%_&+:X,HeOZEy$~";
    print!("    ");
    for c in a[1]..=a[3] {
        print!("{}", (c % 10));
    }
    println!();
    for r in a[2]..=a[4] {
        print!("{:3} ", r);
        for c in a[1]..=a[3] {
            let t = w.tile_at(c, r) as usize;
            let mut ch = chars.get(t).copied().unwrap_or(b'?') as char;
            for e in &w.enemies {
                if ((e.home_x + e.w * 0.5) / 32.0) as i32 == c
                    && ((e.home_y + e.h - 1.0) / 32.0) as i32 == r
                {
                    ch = 'E';
                }
            }
            for s in &w.shrines {
                if (s.x / 32.0) as i32 == c && (s.y / 32.0) as i32 - 1 == r {
                    ch = '$';
                }
            }
            print!("{}", ch);
        }
        println!();
    }
}
