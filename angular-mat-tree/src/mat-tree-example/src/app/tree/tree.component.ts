import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeNestedDataSource, MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

interface FileNode {
  name: string;
  type: 'folder' | 'file';
  children?: FileNode[];
}

const TREE_DATA: FileNode[] = [
  {
    name: 'Applications',
    type: 'folder',
    children: [
      {name: 'Photos', type: 'folder'},
      {name: 'Documents', type: 'folder', children: [
        {name: 'report.docx', type: 'file'},
        {name: 'presentation.pptx', type: 'file'},
      ]},
    ]
  },
  {name: 'Downloads', type: 'folder', children: [
    {name: 'image.jpg', type: 'file'},
    {name: 'setup.exe', type: 'file'},
  ]},
  {name: 'README.md', type: 'file'},
];

@Component({
  selector: 'app-tree',
  imports: [MatTreeModule, MatButtonModule, MatIconModule],
  templateUrl: './tree.component.html',
  styleUrl: './tree.component.css'
})
export class TreeComponent {
  treeControl = new NestedTreeControl<FileNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<FileNode>();

  constructor() {
    this.dataSource.data = TREE_DATA;
  }

  hasNestedChild = (_: number, node: FileNode) => !!node.children && node.children.length > 0;
}
