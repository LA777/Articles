import { Component, ViewChild } from '@angular/core';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { CdkTree } from '@angular/cdk/tree';
import { MatButtonModule } from '@angular/material/button';
import { ArrayDataSource } from '@angular/cdk/collections';

interface FoodNode {
  name: string;
  children?: FoodNode[];
}

const TREE_DATA: FoodNode[] = [
  {
    name: 'Fruit',
    children: [{name: 'Apple'}, {name: 'Banana'}, {name: 'Fruit loops'}],
  },
  {
    name: 'Vegetables',
    children: [
      {
        name: 'Green',
        children: [{name: 'Broccoli'}, {name: 'Brussels sprouts'}],
      },
      {
        name: 'Orange',
        children: [{name: 'Pumpkins'}, {name: 'Carrots'}],
      },
    ],
  },
];

@Component({
  selector: 'app-nested-tree',
  imports: [MatTreeModule, MatIconModule, MatButtonModule],
  templateUrl: './nested-tree.component.html',
  styleUrl: './nested-tree.component.css'
})
export class NestedTreeComponent {
   @ViewChild(CdkTree) tree!: CdkTree<FoodNode>;
    dataSource = new ArrayDataSource(TREE_DATA);
    hasChild = (_: number, node: FoodNode) => !!node.children && node.children.length > 0;
    childrenAccessor = (node: FoodNode) => node.children ?? [];
}
